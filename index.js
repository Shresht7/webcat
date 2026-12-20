import { Readability } from "@mozilla/readability"
import { JSDOM } from "jsdom"
import createDOMPurify from "dompurify"

async function getWebContent(url) {
	const response = await fetch(url)
	if (!response.ok) {
		console.error(`failed to fetch web-content at: ${url}`)
		return
	}
	const content = await response.text()
	return content
}

async function main() {
	const args = process.argv.splice(2)
	if (args.length <= 0) {
		console.error("please provide a url")
		return
	}
	const url = args[0]

	const content = await getWebContent(url)
	const window = new JSDOM(content).window

	createDOMPurify(window).sanitize(window.document.documentElement, { IN_PLACE: true })

	const reader = new Readability(window.document)
	const article = reader.parse()

	// console.log(article)
	console.log(article.textContent)
}

main()
