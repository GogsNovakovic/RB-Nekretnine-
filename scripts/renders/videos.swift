// Room-tour videos: one 20-second MP4 per apartment type, made from the room pictures (JPG or PNG) in
// "Apartment renders/Room views/" or its "Type A/" … folders. A slow camera move over each photo,
// cross-fades between rooms, room captions in the website's fonts, and an end card naming the
// residences of that type.
//
//   npm run render:videos                    all types → "Apartment renders/Videos/Type A - room tour.mp4", …
//   swift scripts/renders/videos.swift B     one type
//
// macOS only, no ffmpeg: AVFoundation encodes H.264 on the media engine, CoreGraphics draws the frames
// and CoreText sets the text. Rooms come from the file names ("Type B - 3 - Master bedroom.jpg"), the
// residences of each type and their bedroom and bathroom counts from website/js/data.js, so a new or
// replaced room picture only needs this script run again.

import AVFoundation
import CoreGraphics
import CoreText
import Foundation
import ImageIO

let W = 1920, H = 1080
let FPS: Int32 = 30
let DURATION = 20.0
let FADE = 0.6 // cross-fade between rooms (s)
let TITLE_OUT = (2.3, 2.9) // opening title fades out between these times
let END_IN = (16.8, 17.6) // end card fades in between these times; the room photos end at the second
let BITRATE = 8_000_000

let root = URL(fileURLWithPath: #filePath).deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
let roomsDir = root.appendingPathComponent("Apartment renders/Room views")
let outDir = root.appendingPathComponent("Apartment renders/Videos")

func fail(_ msg: String) -> Never {
  FileHandle.standardError.write((msg + "\n").data(using: .utf8)!)
  exit(1)
}

/* ------------------------------------------------------------------ data */

struct Residence { let id: String; let plan: String; let floor: Int; let bedrooms: Int; let bathrooms: Int }

guard let dataJS = try? String(contentsOf: root.appendingPathComponent("website/js/data.js"), encoding: .utf8) else { fail("website/js/data.js not found") }
let resRE = try! NSRegularExpression(pattern: #"\{ id: "([^"]+)", plan: "([A-Z])", floor: (\d+),.*?bedrooms: (\d+), bathrooms: (\d+)"#)
let residences: [Residence] = resRE.matches(in: dataJS, range: NSRange(dataJS.startIndex..., in: dataJS)).map { m in
  let g = { (i: Int) in String(dataJS[Range(m.range(at: i), in: dataJS)!]) }
  return Residence(id: g(1), plan: g(2), floor: Int(g(3))!, bedrooms: Int(g(4))!, bathrooms: Int(g(5))!)
}

let WORDS = ["", "One", "Two", "Three", "Four", "Five"]
func count(_ n: Int, _ noun: String) -> String { (n < WORDS.count ? WORDS[n] : String(n)) + " " + noun + (n == 1 ? "" : "s") }

struct Room { let url: URL; let caption: String; let weight: Double }

func rooms(of type: String) -> [Room] {
  // in the type's own folder ("Room views/Type B/Type B - 1 - Entrance hall.png") or loose in "Room views/"
  let dirs = [roomsDir.appendingPathComponent("Type \(type)"), roomsDir]
  let files = dirs.flatMap { dir in ((try? FileManager.default.contentsOfDirectory(atPath: dir.path)) ?? []).map { (dir, $0) } }
  let prefix = "Type \(type) - "
  let pictures: Set<String> = ["jpg", "jpeg", "png"]
  return files.filter { $0.1.hasPrefix(prefix) && pictures.contains(($0.1 as NSString).pathExtension.lowercased()) }
    .compactMap { dir, f -> (Int, URL, String)? in
      let rest = f.dropFirst(prefix.count).split(separator: " ", maxSplits: 1)
      guard let n = Int(rest.first ?? "") else { return nil } // skips previews such as "Type C - zz C1a"
      return (n, dir.appendingPathComponent(f), f)
    }
    .sorted { $0.0 < $1.0 }
    .map { (_, url, f) in
      // "Type C - 1 - Kitchen, dining and living room, from the front door.jpg" → "Kitchen, dining and living room"
      var name = String((f as NSString).deletingPathExtension.components(separatedBy: " - ").dropFirst(2).joined(separator: " - "))
      if let r = name.range(of: ", from ") { name = String(name[..<r.lowerBound]) }
      let n = name.lowercased()
      let weight = n.contains("living") ? 1.6
        : n.contains("bedroom") ? 1.15
        : ["bath", "en-suite", "kitchen", "balcony", "terrace"].contains(where: n.contains) ? 1.0
        : 0.8 // halls, wardrobes, laundries
      return Room(url: url, caption: name, weight: weight)
    }
}

/* ------------------------------------------------------------- drawing kit */

let sRGB = CGColorSpace(name: CGColorSpace.sRGB)!
func rgb(_ hex: UInt32, _ a: CGFloat = 1) -> CGColor {
  CGColor(colorSpace: sRGB, components: [CGFloat((hex >> 16) & 255) / 255, CGFloat((hex >> 8) & 255) / 255, CGFloat(hex & 255) / 255, a])!
}
let NIGHT: UInt32 = 0x000F26, NIGHT2: UInt32 = 0x0A1B36, GLOW: UInt32 = 0x1B3258, GOLD: UInt32 = 0xC5A169

func loadFont(_ file: String) -> CTFontDescriptor {
  let url = root.appendingPathComponent("website/assets/fonts/" + file)
  guard let data = try? Data(contentsOf: url),
        let d = (CTFontManagerCreateFontDescriptorsFromData(data as CFData) as? [CTFontDescriptor])?.first
  else { fail("Cannot load font \(url.path)") }
  return d
}
let ROSARIO = loadFont("rosario-latin-wght-normal.woff2") // headings, as on the website
let MONTSERRAT = loadFont("montserrat-latin-wght-normal.woff2") // body and captions

/** A variable-font instance: `weight` on the font's wght axis (Rosario 300–700, Montserrat 100–900). */
func font(_ base: CTFontDescriptor, _ weight: Double, _ size: CGFloat) -> CTFont {
  let wght = NSNumber(value: 0x7767_6874) // 'wght'
  let d = CTFontDescriptorCreateCopyWithAttributes(base, [kCTFontVariationAttribute: [wght: weight]] as CFDictionary)
  return CTFontCreateWithFontDescriptor(d, size, nil)
}

struct Text {
  let line: CTLine
  let width: CGFloat // without the tracking after the last letter, so centred text is centred
  init(_ s: String, _ f: CTFont, _ color: CGColor, tracking: CGFloat = 0) {
    let kern = tracking * CTFontGetSize(f)
    let attrs: [NSAttributedString.Key: Any] = [
      NSAttributedString.Key(kCTFontAttributeName as String): f,
      NSAttributedString.Key(kCTForegroundColorAttributeName as String): color,
      NSAttributedString.Key(kCTKernAttributeName as String): kern,
    ]
    line = CTLineCreateWithAttributedString(NSAttributedString(string: s, attributes: attrs))
    width = CGFloat(CTLineGetTypographicBounds(line, nil, nil, nil)) - kern
  }
  /** `y` is the baseline, measured from the top of the frame; `align` 0 = left, 0.5 = centre. */
  func draw(_ ctx: CGContext, x: CGFloat, y: CGFloat, align: CGFloat = 0) {
    ctx.textMatrix = .identity
    ctx.textPosition = CGPoint(x: x - width * align, y: CGFloat(H) - y)
    CTLineDraw(line, ctx)
  }
}

/** A filled rectangle, `y` from the top of the frame. */
func bar(_ ctx: CGContext, x: CGFloat, y: CGFloat, w: CGFloat, h: CGFloat, _ color: CGColor) {
  ctx.setFillColor(color)
  ctx.fill(CGRect(x: x, y: CGFloat(H) - y - h, width: w, height: h))
}

func clamp01(_ v: Double) -> Double { min(1, max(0, v)) }
func smooth(_ a: Double, _ b: Double, _ t: Double) -> Double { let k = clamp01((t - a) / (b - a)); return k * k * (3 - 2 * k) }
func easeOut(_ k: Double) -> Double { 1 - pow(1 - clamp01(k), 3) }

func loadImage(_ url: URL) -> CGImage {
  guard let src = CGImageSourceCreateWithURL(url as CFURL, nil),
        let img = CGImageSourceCreateImageAtIndex(src, 0, [kCGImageSourceShouldCacheImmediately: true] as CFDictionary)
  else { fail("Cannot read \(url.path)") }
  return img
}
let logo = loadImage(root.appendingPathComponent("public/brand/rb-nekretnine-logo-transparent.png"))

/* ----------------------------------------------------------------- one video */

/** Camera moves, used in turn: push in, pan right, pull out, pan left. Zoom 1 = the widest 16:9 crop of the photo. */
let MOVES: [(z0: Double, z1: Double, x0: Double, x1: Double)] = [
  (1.00, 1.07, 0.5, 0.5),
  (1.10, 1.13, 0.465, 0.535),
  (1.08, 1.00, 0.5, 0.5),
  (1.10, 1.13, 0.535, 0.465),
]

func makeVideo(type: String) {
  let list = rooms(of: type)
  guard !list.isEmpty else { fail("No room views for Type \(type) in \(roomsDir.path)") }
  let homes = residences.filter { $0.plan == type }.sorted { $0.floor < $1.floor }
  guard let first = homes.first else { fail("No residences of Type \(type) in data.js") }
  let images = list.map { loadImage($0.url) }

  // shot timing: lengths in proportion to the room's weight (the first room also carries the title)
  let n = list.count
  var weights = list.map(\.weight)
  weights[0] += 0.9
  let span = END_IN.1 + Double(n - 1) * FADE
  let total = weights.reduce(0, +)
  var starts: [Double] = [], ends: [Double] = []
  var s = 0.0
  for w in weights {
    let d = w / total * span
    starts.append(s); ends.append(s + d)
    s += d - FADE
  }

  // text that does not change from frame to frame
  let white = rgb(0xFFFFFF), muted = rgb(0xFFFFFF, 0.78), gold = rgb(GOLD)
  let detail = count(first.bedrooms, "bedroom") + " · " + count(first.bathrooms, "bathroom").lowercased()
  let ids = homes.map(\.id).joined(separator: " · ")
  let T = (
    rbBig: Text("RB", font(ROSARIO, 600, 104), white, tracking: 0.16),
    subBig: Text("RESIDENCES", font(MONTSERRAT, 600, 21), gold, tracking: 0.42),
    type: Text("TYPE \(type)", font(ROSARIO, 600, 52), white, tracking: 0.05),
    detail: Text(detail, font(MONTSERRAT, 500, 25), rgb(0xFFFFFF, 0.88), tracking: 0.04),
    ids: Text("RESIDENCES " + ids, font(MONTSERRAT, 600, 18), gold, tracking: 0.24),
    devBy: Text("A DEVELOPMENT BY", font(MONTSERRAT, 500, 14), muted, tracking: 0.22),
    note: Text("Computer-generated images. Furniture, colours and finishes show a suggested scheme.", font(MONTSERRAT, 400, 16), rgb(0xFFFFFF, 0.55), tracking: 0.02)
  )
  let captions = list.enumerated().map { i, r in
    (count: Text(String(format: "%02d / %02d", i + 1, n), font(MONTSERRAT, 600, 17), gold, tracking: 0.32),
     name: Text(r.caption.uppercased(), font(MONTSERRAT, 600, 34), white, tracking: 0.12))
  }
  let bottomScrim = CGGradient(colorsSpace: sRGB, colors: [rgb(NIGHT, 0.66), rgb(NIGHT, 0.28), rgb(NIGHT, 0)] as CFArray, locations: [0, 0.45, 1])!
  let endGlow = CGGradient(colorsSpace: sRGB, colors: [rgb(GLOW), rgb(NIGHT2), rgb(NIGHT)] as CFArray, locations: [0, 0.55, 1])!

  func drawPhoto(_ ctx: CGContext, _ i: Int, _ t: Double) {
    let img = images[i]
    let iw = Double(img.width), ih = Double(img.height)
    let mv = MOVES[i % MOVES.count]
    let u = clamp01((t - starts[i]) / (ends[i] - starts[i]))
    let z = mv.z0 + (mv.z1 - mv.z0) * u
    let cx = mv.x0 + (mv.x1 - mv.x0) * u
    // widest 16:9 crop, then zoomed; kept inside the photo
    let (bw, bh) = iw / ih > 16.0 / 9 ? (ih * 16 / 9, ih) : (iw, iw * 9 / 16)
    let cw = bw / z, ch = bh / z
    let x0 = min(max(cx * iw - cw / 2, 0), iw - cw)
    let y0 = min(max(0.5 * ih - ch / 2, 0), ih - ch)
    let k = Double(W) / cw
    ctx.draw(img, in: CGRect(x: -x0 * k, y: Double(H) + y0 * k - ih * k, width: iw * k, height: ih * k))
  }

  func drawFrame(_ ctx: CGContext, _ t: Double) {
    ctx.interpolationQuality = .high
    ctx.setFillColor(rgb(NIGHT))
    ctx.fill(CGRect(x: 0, y: 0, width: W, height: H))

    // room photos: each new one fades in over the one before
    if t < END_IN.1 {
      for i in 0..<n where t >= starts[i] && t <= ends[i] {
        ctx.setAlpha(i == 0 ? 1 : CGFloat(clamp01((t - starts[i]) / FADE)))
        drawPhoto(ctx, i, t)
      }
      ctx.setAlpha(1)
      ctx.drawLinearGradient(bottomScrim, start: CGPoint(x: 0, y: 0), end: CGPoint(x: 0, y: Double(H) * 0.42), options: [])
    }

    // opening title, on the first room darkened
    let ta = 1 - smooth(TITLE_OUT.0, TITLE_OUT.1, t)
    if ta > 0 {
      ctx.setAlpha(1)
      ctx.setFillColor(rgb(NIGHT, CGFloat(0.5 * ta)))
      ctx.fill(CGRect(x: 0, y: 0, width: W, height: H))
      ctx.setAlpha(CGFloat(ta))
      let cx = CGFloat(W) / 2, dy = CGFloat(-10 * (1 - ta))
      T.rbBig.draw(ctx, x: cx, y: 432 + dy, align: 0.5)
      T.subBig.draw(ctx, x: cx, y: 478 + dy, align: 0.5)
      bar(ctx, x: cx - 28, y: 520 + dy, w: 56, h: 3, gold)
      T.type.draw(ctx, x: cx, y: 612 + dy, align: 0.5)
      T.detail.draw(ctx, x: cx, y: 660 + dy, align: 0.5)
      ctx.setAlpha(1)
    }

    // room caption, lower left: in once the room has mostly faded in, out before the next one comes
    for i in 0..<n {
      let a0 = i == 0 ? TITLE_OUT.1 - 0.1 : starts[i] + FADE * 0.6
      let a1 = i == n - 1 ? END_IN.0 - 0.1 : ends[i] - FADE * 0.5
      guard t >= a0 && t <= a1 && a1 - a0 > 0.8 else { continue }
      let k = easeOut((t - a0) / 0.4)
      let a = min(k, clamp01((a1 - t) / 0.25))
      let dy = CGFloat(14 * (1 - k))
      ctx.setAlpha(CGFloat(a))
      bar(ctx, x: 96, y: 900 + dy, w: 44, h: 3, gold)
      captions[i].count.draw(ctx, x: 96, y: 942 + dy)
      captions[i].name.draw(ctx, x: 96, y: 990 + dy)
      ctx.setAlpha(1)
    }

    // end card
    let ea = smooth(END_IN.0, END_IN.1, t)
    if ea > 0 {
      ctx.setAlpha(CGFloat(ea))
      ctx.saveGState()
      ctx.clip(to: CGRect(x: 0, y: 0, width: W, height: H))
      ctx.drawRadialGradient(endGlow, startCenter: CGPoint(x: Double(W) / 2, y: Double(H) * 0.56), startRadius: 0,
                             endCenter: CGPoint(x: Double(W) / 2, y: Double(H) * 0.56), endRadius: Double(W) * 0.62, options: [.drawsAfterEndLocation])
      ctx.restoreGState()
      let ca = smooth(END_IN.0 + 0.4, END_IN.1 + 0.5, t)
      let cx = CGFloat(W) / 2, dy = CGFloat(12 * (1 - ca))
      ctx.setAlpha(CGFloat(ca))
      T.rbBig.draw(ctx, x: cx, y: 300 + dy, align: 0.5)
      T.subBig.draw(ctx, x: cx, y: 346 + dy, align: 0.5)
      bar(ctx, x: cx - 28, y: 390 + dy, w: 56, h: 3, gold)
      T.type.draw(ctx, x: cx, y: 478 + dy, align: 0.5)
      T.detail.draw(ctx, x: cx, y: 526 + dy, align: 0.5)
      T.ids.draw(ctx, x: cx, y: 574 + dy, align: 0.5)
      T.devBy.draw(ctx, x: cx, y: 748 + dy, align: 0.5)
      let lw: CGFloat = 230, lh = lw * CGFloat(logo.height) / CGFloat(logo.width)
      ctx.draw(logo, in: CGRect(x: cx - lw / 2, y: CGFloat(H) - (772 + dy) - lh, width: lw, height: lh))
      T.note.draw(ctx, x: cx, y: 1030, align: 0.5)
      ctx.setAlpha(1)
    }
  }

  /* encode */
  try? FileManager.default.createDirectory(at: outDir, withIntermediateDirectories: true)
  let url = outDir.appendingPathComponent("Type \(type) - room tour.mp4")
  try? FileManager.default.removeItem(at: url)
  let writer = try! AVAssetWriter(outputURL: url, fileType: .mp4)
  writer.shouldOptimizeForNetworkUse = true // index at the front, so browsers start playing before the end arrives
  let input = AVAssetWriterInput(mediaType: .video, outputSettings: [
    AVVideoCodecKey: AVVideoCodecType.h264,
    AVVideoWidthKey: W,
    AVVideoHeightKey: H,
    AVVideoCompressionPropertiesKey: [
      AVVideoAverageBitRateKey: BITRATE,
      AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
      AVVideoMaxKeyFrameIntervalKey: Int(FPS) * 2,
      AVVideoExpectedSourceFrameRateKey: Int(FPS),
    ],
    AVVideoColorPropertiesKey: [
      AVVideoColorPrimariesKey: AVVideoColorPrimaries_ITU_R_709_2,
      AVVideoTransferFunctionKey: AVVideoTransferFunction_ITU_R_709_2,
      AVVideoYCbCrMatrixKey: AVVideoYCbCrMatrix_ITU_R_709_2,
    ],
  ])
  input.expectsMediaDataInRealTime = false
  let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
    kCVPixelBufferWidthKey as String: W,
    kCVPixelBufferHeightKey as String: H,
    kCVPixelBufferCGBitmapContextCompatibilityKey as String: true,
  ])
  writer.add(input)
  guard writer.startWriting() else { fail("Cannot write \(url.path): \(writer.error?.localizedDescription ?? "")") }
  writer.startSession(atSourceTime: .zero)

  let frames = Int(DURATION * Double(FPS))
  let t0 = Date()
  for f in 0..<frames {
    while !input.isReadyForMoreMediaData { Thread.sleep(forTimeInterval: 0.002) }
    var buffer: CVPixelBuffer?
    CVPixelBufferPoolCreatePixelBuffer(nil, adaptor.pixelBufferPool!, &buffer)
    guard let pb = buffer else { fail("No pixel buffer") }
    CVBufferSetAttachment(pb, kCVImageBufferColorPrimariesKey, kCVImageBufferColorPrimaries_ITU_R_709_2, .shouldPropagate)
    CVBufferSetAttachment(pb, kCVImageBufferTransferFunctionKey, kCVImageBufferTransferFunction_ITU_R_709_2, .shouldPropagate)
    CVBufferSetAttachment(pb, kCVImageBufferYCbCrMatrixKey, kCVImageBufferYCbCrMatrix_ITU_R_709_2, .shouldPropagate)
    CVPixelBufferLockBaseAddress(pb, [])
    let ctx = CGContext(data: CVPixelBufferGetBaseAddress(pb), width: W, height: H, bitsPerComponent: 8,
                        bytesPerRow: CVPixelBufferGetBytesPerRow(pb), space: sRGB,
                        bitmapInfo: CGImageAlphaInfo.premultipliedFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue)!
    drawFrame(ctx, Double(f) / Double(FPS))
    CVPixelBufferUnlockBaseAddress(pb, [])
    if !adaptor.append(pb, withPresentationTime: CMTime(value: CMTimeValue(f), timescale: FPS)) {
      fail("Encoding failed at frame \(f): \(writer.error?.localizedDescription ?? "")")
    }
  }
  input.markAsFinished()
  let done = DispatchSemaphore(value: 0)
  writer.finishWriting { done.signal() }
  done.wait()
  guard writer.status == .completed else { fail("Writing failed: \(writer.error?.localizedDescription ?? "")") }
  // the web-optimised rewrite can leave its first pass behind as "<name>.sb-…"
  for f in (try? FileManager.default.contentsOfDirectory(atPath: outDir.path)) ?? [] where f.hasPrefix(url.lastPathComponent + ".sb-") {
    try? FileManager.default.removeItem(at: outDir.appendingPathComponent(f))
  }
  let size = (try? FileManager.default.attributesOfItem(atPath: url.path)[.size] as? Int) ?? 0
  let shots = zip(list, zip(starts, ends)).map { r, se in String(format: "%@ %.1f–%.1f s", r.caption, se.0, se.1) }
  print(String(format: "Type %@: %d rooms, %.1f MB, %.0f s → %@", type, n, Double(size) / 1e6, Date().timeIntervalSince(t0), url.lastPathComponent))
  shots.forEach { print("   " + $0) }
}

let wanted = CommandLine.arguments.dropFirst().map { $0.uppercased() }
let types = wanted.isEmpty ? Array(Set(residences.map(\.plan))).sorted() : wanted
for t in types { makeVideo(type: t) }
