// Calibration helper: prints the live mouse cursor position (in screen points,
// the same coordinate system CGEvent click injection uses) once per second.
// Move the mouse over each nav icon in the game and read off the coordinate
// printed here — don't derive click coordinates from screenshot pixels, since
// screenshots may be Retina-scaled (2x) relative to screen points.
//
// Usage: swift mouse_position.swift
// Ctrl+C to stop.

import AppKit
import Foundation

while true {
    let loc = NSEvent.mouseLocation // origin bottom-left, in screen points
    // Also show top-left-origin version since that's what most people expect.
    if let screen = NSScreen.main {
        let topLeftY = screen.frame.height - loc.y
        print(String(format: "bottom-left origin: (%.0f, %.0f)   top-left origin: (%.0f, %.0f)",
                     loc.x, loc.y, loc.x, topLeftY))
        fflush(stdout)
    }
    Thread.sleep(forTimeInterval: 1.0)
}
