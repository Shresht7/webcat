import { JSDOM } from "jsdom"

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
	console.log(doc)
}

main()
