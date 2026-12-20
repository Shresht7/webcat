
async function main() {
	const url = "https://github.com/mozilla/readability"

	const response = await fetch(url)
	if (!response.ok) {
		console.error(`failed to fetch web-content at: ${url}`)
		return
	}

	const content = await response.text()
	console.log(content)
}

main()
