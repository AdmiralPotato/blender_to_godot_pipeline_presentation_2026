import { marked } from './dependencies/marked.esm.js';

const headers = await fetch('../README.md');
const markdown = await headers.text();
const html = marked(markdown);
const cauldron = document.createElement('div')
cauldron.innerHTML += html;
let section;
let sectionIndex = 0;
const children = [...cauldron.childNodes];
const sectionCount = children.filter(child => child.tagName === 'HR').length + 1;
const startSection = () => {
	section = document.createElement('section');
	section.id = 'page-' + sectionIndex;
	document.body.appendChild(section);
	if (sectionIndex > 0) {
		const prevLink = document.createElement('a');
		prevLink.href = '#page-' + (sectionIndex - 1);
		prevLink.className = 'page-link prev';
		prevLink.innerText = 'Prev';
		section.appendChild(prevLink);
	}
	sectionIndex += 1;
	// don't show nextLink if sectionIndex is at the end
	if (sectionIndex >= sectionCount) { return; }
	const nextLink = document.createElement('a');
	nextLink.href = '#page-' + sectionIndex;
	nextLink.className = 'page-link next';
	nextLink.innerText = 'Next';
	section.appendChild(nextLink);
}
startSection();
const hashBeforeContent = window.location.hash;
window.location.hash = '';
children.forEach(child => {
	if (child.tagName === 'HR') {
		startSection();
		return;
	}
	section.appendChild(child);
});
window.location.hash = hashBeforeContent;

window.addEventListener('keydown', (event) => {
	if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') { return; }
	const direction = event.key === 'ArrowRight' ? '.next' : '.prev';
	let target = document.body.querySelector(/* css */`
		body:not(:has(section:target)) section#page-0 .page-link${direction},
		section:target .page-link${direction}
	`);
	if (!target) { return; }
	target.click();
});
