export function scrollReveal(node: HTMLElement, options: { delay?: number; duration?: number } = {}) {
	const { delay = 0, duration = 800 } = options;

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					setTimeout(() => {
						entry.target.classList.add('revealed');
					}, delay);
					observer.unobserve(entry.target);
				}
			});
		},
		{
			threshold: 0.1,
			rootMargin: '0px 0px -50px 0px'
		}
	);

	node.style.setProperty('--reveal-duration', `${duration}ms`);
	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
