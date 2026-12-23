import Foundation
import Vision
import CoreImage

let a = CommandLine.arguments
guard a.count == 3 else {
    print("usage: lift_subject <in> <out>")
    exit(2)
}
guard let ci = CIImage(contentsOf: URL(fileURLWithPath: a[1])) else {
    print("READ_FAIL")
    exit(1)
}
let h = VNImageRequestHandler(ciImage: ci, options: [:])
let r = VNGenerateForegroundInstanceMaskRequest()
do {
    try h.perform([r])
    guard let o = r.results?.first else {
        print("NO_SUBJECT")
        exit(3)
    }
    let buf = try o.generateMaskedImage(
        ofInstances: o.allInstances,
        from: h,
        croppedToInstancesExtent: true
    )
    try CIContext().writePNGRepresentation(
        of: CIImage(cvPixelBuffer: buf),
        to: URL(fileURLWithPath: a[2]),
        format: .RGBA8,
        colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!
    )
    print("OK")
} catch {
    print("ERR \(error)")
    exit(1)
}
