// Standalone OCR test harness using macOS's native Vision framework.
// Usage: swift vision_ocr.swift <image path>
// Prints each recognized text block with its confidence and normalized bounding box.
// This is a throwaway test script to validate OCR accuracy against real game
// screenshots before wiring this logic into the actual Tauri Rust backend.

import Vision
import AppKit

guard CommandLine.arguments.count > 1 else {
    print("Usage: swift vision_ocr.swift <image path>")
    exit(1)
}

let path = CommandLine.arguments[1]
guard let image = NSImage(contentsOfFile: path),
      let cgImage = image.cgImage(forProposedRect: nil, context: nil, hints: nil) else {
    print("Could not load image at \(path)")
    exit(1)
}

let request = VNRecognizeTextRequest { request, error in
    if let error = error {
        print("Error: \(error)")
        return
    }
    guard let observations = request.results as? [VNRecognizedTextObservation] else { return }
    for obs in observations {
        guard let candidate = obs.topCandidates(1).first else { continue }
        let box = obs.boundingBox
        print(String(format: "[%.2f] \"%@\"  bbox=(x:%.3f y:%.3f w:%.3f h:%.3f)",
                     candidate.confidence, candidate.string,
                     box.origin.x, box.origin.y, box.width, box.height))
    }
}
request.recognitionLevel = .accurate
request.usesLanguageCorrection = false
// Wuthering Waves UI is commonly read in either English or Simplified Chinese.
request.recognitionLanguages = ["en-US", "zh-Hans"]

let handler = VNImageRequestHandler(cgImage: cgImage, options: [:])
try? handler.perform([request])
