// Website copies of the room-tour videos, for the "3D Apartment Tour" on the residence page, which
// scrubs the video as the visitor scrolls. Scrubbing seeks on almost every frame, and a browser can
// only start decoding at a keyframe, so these copies have a keyframe every few frames and no B-frames
// (the originals have one every 2 seconds, which makes scrolling backwards stutter). Also writes a
// poster (the first frame) that shows while the video downloads.
//
//   npm run render:web-videos     "Apartment renders/Videos/Type A - room tour.mp4", …
//                                 → website/assets/video/tour-a.mp4 and tour-a.jpg, …
//   swift scripts/renders/web-videos.swift B     one type
//
// Run it after `npm run render:videos`. macOS only (AVFoundation), no ffmpeg needed.

import AVFoundation
import CoreGraphics
import CoreImage
import Foundation
import ImageIO
import UniformTypeIdentifiers

let KEYFRAME_EVERY = Int(ProcessInfo.processInfo.environment["KEYFRAME_EVERY"] ?? "") ?? 6 // frames (0.2 s at 30 fps)
let BITRATE = Int(ProcessInfo.processInfo.environment["BITRATE"] ?? "") ?? 8_000_000

let root = URL(fileURLWithPath: #filePath).deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
let inDir = root.appendingPathComponent("Apartment renders/Videos")
let outDir = URL(fileURLWithPath: ProcessInfo.processInfo.environment["OUT_DIR"] ?? root.appendingPathComponent("website/assets/video").path)

func fail(_ msg: String) -> Never {
  FileHandle.standardError.write((msg + "\n").data(using: .utf8)!)
  exit(1)
}

func run(_ work: @escaping () async throws -> Void) {
  let done = DispatchSemaphore(value: 0)
  Task {
    do { try await work() } catch { fail("\(error)") }
    done.signal()
  }
  done.wait()
}

func transcode(type: String) async throws {
  let src = inDir.appendingPathComponent("Type \(type) - room tour.mp4")
  guard FileManager.default.fileExists(atPath: src.path) else { fail("Missing \(src.path); run npm run render:videos first") }
  let asset = AVURLAsset(url: src)
  guard let track = try await asset.loadTracks(withMediaType: .video).first else { fail("No video track in \(src.lastPathComponent)") }
  let size = try await track.load(.naturalSize)
  let fps = try await track.load(.nominalFrameRate)
  let w = Int(size.width), h = Int(size.height)

  try? FileManager.default.createDirectory(at: outDir, withIntermediateDirectories: true)
  let name = "tour-\(type.lowercased())"
  let url = outDir.appendingPathComponent(name + ".mp4")
  try? FileManager.default.removeItem(at: url)

  let reader = try AVAssetReader(asset: asset)
  let output = AVAssetReaderTrackOutput(track: track, outputSettings: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange,
  ])
  output.alwaysCopiesSampleData = false
  reader.add(output)

  let writer = try AVAssetWriter(outputURL: url, fileType: .mp4)
  writer.shouldOptimizeForNetworkUse = true
  let input = AVAssetWriterInput(mediaType: .video, outputSettings: [
    AVVideoCodecKey: AVVideoCodecType.h264,
    AVVideoWidthKey: w,
    AVVideoHeightKey: h,
    AVVideoCompressionPropertiesKey: [
      AVVideoAverageBitRateKey: BITRATE,
      AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
      AVVideoMaxKeyFrameIntervalKey: KEYFRAME_EVERY,
      AVVideoAllowFrameReorderingKey: false, // no B-frames: every frame decodes from the ones before it
      AVVideoExpectedSourceFrameRateKey: Int(fps.rounded()),
    ],
    AVVideoColorPropertiesKey: [
      AVVideoColorPrimariesKey: AVVideoColorPrimaries_ITU_R_709_2,
      AVVideoTransferFunctionKey: AVVideoTransferFunction_ITU_R_709_2,
      AVVideoYCbCrMatrixKey: AVVideoYCbCrMatrix_ITU_R_709_2,
    ],
  ])
  input.expectsMediaDataInRealTime = false
  writer.add(input)

  guard reader.startReading() else { fail("Cannot read \(src.lastPathComponent): \(reader.error?.localizedDescription ?? "")") }
  guard writer.startWriting() else { fail("Cannot write \(url.path): \(writer.error?.localizedDescription ?? "")") }
  writer.startSession(atSourceTime: .zero)

  let t0 = Date()
  var frames = 0
  var poster: CGImage?
  while let sample = output.copyNextSampleBuffer() {
    if poster == nil, let pb = CMSampleBufferGetImageBuffer(sample) { poster = cgImage(pb) }
    while !input.isReadyForMoreMediaData { try await Task.sleep(nanoseconds: 2_000_000) }
    if !input.append(sample) { fail("Encoding failed at frame \(frames): \(writer.error?.localizedDescription ?? "")") }
    frames += 1
  }
  if reader.status == .failed { fail("Reading failed: \(reader.error?.localizedDescription ?? "")") }
  input.markAsFinished()
  await writer.finishWriting()
  guard writer.status == .completed else { fail("Writing failed: \(writer.error?.localizedDescription ?? "")") }
  for f in (try? FileManager.default.contentsOfDirectory(atPath: outDir.path)) ?? [] where f.hasPrefix(url.lastPathComponent + ".sb-") {
    try? FileManager.default.removeItem(at: outDir.appendingPathComponent(f))
  }

  // poster: the first frame, so nothing jumps when the video takes over
  if let img = poster {
    let jpg = outDir.appendingPathComponent(name + ".jpg")
    guard let dest = CGImageDestinationCreateWithURL(jpg as CFURL, UTType.jpeg.identifier as CFString, 1, nil) else { fail("Cannot write \(jpg.path)") }
    CGImageDestinationAddImage(dest, scaled(img, width: 1280), [kCGImageDestinationLossyCompressionQuality: 0.8] as CFDictionary)
    CGImageDestinationFinalize(dest)
  }

  let bytes = (try? FileManager.default.attributesOfItem(atPath: url.path)[.size] as? Int) ?? 0
  print(String(format: "Type %@: %d frames, keyframe every %d, %.1f MB, %.0f s → %@", type, frames, KEYFRAME_EVERY, Double(bytes) / 1e6,
               Date().timeIntervalSince(t0), url.path.replacingOccurrences(of: root.path + "/", with: "")))
}

// CoreImage converts the decoder's YUV frame to RGB for the poster.
let sRGB = CGColorSpace(name: CGColorSpace.sRGB)!
let ciContext = CIContext(options: [.workingColorSpace: sRGB])
func cgImage(_ pb: CVPixelBuffer) -> CGImage? {
  let img = CIImage(cvPixelBuffer: pb)
  return ciContext.createCGImage(img, from: img.extent, format: .RGBA8, colorSpace: sRGB)
}

func scaled(_ img: CGImage, width: Int) -> CGImage {
  let height = Int((Double(img.height) * Double(width) / Double(img.width)).rounded())
  let ctx = CGContext(data: nil, width: width, height: height, bitsPerComponent: 8, bytesPerRow: 0,
                      space: sRGB, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
  ctx.interpolationQuality = .high
  ctx.draw(img, in: CGRect(x: 0, y: 0, width: width, height: height))
  return ctx.makeImage()!
}

let wanted = CommandLine.arguments.dropFirst().map { $0.uppercased() }
let found = ((try? FileManager.default.contentsOfDirectory(atPath: inDir.path)) ?? [])
  .compactMap { f -> String? in
    guard f.hasPrefix("Type "), f.hasSuffix(" - room tour.mp4") else { return nil }
    return String(f.dropFirst(5).prefix(while: { $0 != " " }))
  }.sorted()
let types = wanted.isEmpty ? found : wanted
if types.isEmpty { fail("No room-tour videos in \(inDir.path); run npm run render:videos first") }
for t in types { run { try await transcode(type: t) } }
