export function createNavBar() {

	return `
		<div class="navbar-content">
			<div class="link-wrapper first">
				<a href="#" id="exhibitLink" data-song class="exhibit-link">Play our song <i>♪</i></a>
			</div>
			<div class="link-wrapper middle">
				<span id="moreLink" class="more-link">
					<span id="exhibitLabel" class="exhibit-label">
						Our time-traveling<br>love gallery
					</span>
				</span>
				<span id="playerWrapper" class="player-wrapper" data-song role="button" tabindex="0" aria-label="Play or pause our song">
					<span class="player-label">
						<span class="hide-on-mobiles">Our song</span>
						<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/></svg>
					</span>
				</span>
				<span class="headphones">
					<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
					<span>Nov 19, 2025 to Dec 19, 2026</span>
				</span>
				<span class="attribution">
					<span>Made with 💙 by Rea</span>
				</span>
			</div>
			<div class="link-wrapper last">
				<span id="closeLink" class="close-link"><i>×</i> Exit Fullscreen</span>
			</div>
		</div>
	`
}
