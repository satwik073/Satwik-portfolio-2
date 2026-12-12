// Sets proper PDF metadata (author, title, subject, keywords) on the résumé.
// Headless Chrome otherwise writes its user agent as the author.
import PDFKit
let path = CommandLine.arguments[1]
let doc = PDFDocument(url: URL(fileURLWithPath: path))!
var attrs = doc.documentAttributes ?? [:]
attrs[PDFDocumentAttribute.authorAttribute] = "Satwik Kanhere"
attrs[PDFDocumentAttribute.creatorAttribute] = "Satwik Kanhere"
attrs[PDFDocumentAttribute.titleAttribute] = "Satwik Kanhere — Full-Stack Software Engineer, Bengaluru — Résumé"
attrs[PDFDocumentAttribute.subjectAttribute] = "Résumé of Satwik Kanhere, Full-Stack Software Engineer and Software Developer in Bengaluru"
attrs[PDFDocumentAttribute.keywordsAttribute] = ["Full-Stack Software Engineer", "Software Developer", "React", "Next.js", "TypeScript", "Node.js", "FastAPI", "Python", "Bengaluru"]
doc.documentAttributes = attrs
guard doc.write(to: URL(fileURLWithPath: path)) else { fatalError("could not write \(path)") }
print("metadata set")
