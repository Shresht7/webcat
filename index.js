import { JSDOM } from "jsdom"
import { Readability } from "@mozilla/readability"

const url = "https://github.com/mozilla/readability"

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
	const content = await getWebContent(url)
	const doc = new JSDOM(content)
	const reader = new Readability(doc.window.document)
	const article = reader.parse()
	console.log(article)
}

main()
