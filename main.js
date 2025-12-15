// @ts-nocheck
const searchBtn = document.getElementById("nav_search_btn");
const searchInput = document.getElementById("search");
const searchForm = document.getElementById("search_form");
const footerSearchForm = document.getElementById("footer_search_form");


if (searchBtn && searchInput) {
	searchBtn.addEventListener("click", () => {
		if (searchInput.classList.contains("d-none")) {
			searchInput.classList.remove("d-none")
		} else {
			searchInput.classList.add("d-none")
		}
	});
}

const handleSubmit = async (source) => {
	const formData = new FormData(source === "nav" ? searchForm : footerSearchForm);
	try {
		const response = await fetch("https://pmnews.com/search", {
			method: "POST",
			body: formData,
		});
		const result = await response.json();
		console.log('Success:', result);

	} catch (error) {
		console.error('Error:', error);
	}
}
if (searchForm) {
	searchForm.addEventListener("submit", (ev) => {
		ev.preventDefault();
		handleSubmit("nav");
	})
}
if (footerSearchForm) {
	footerSearchForm.addEventListener("submit", (ev) => {
		ev.preventDefault();
		handleSubmit("footer")
	})
}

