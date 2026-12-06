import { STOPS, FUTURE } from '../data.js';

export function createDialer() {
	return `
		<div class="preload-instructions">
			<div class="instructions">
				<p class="instruct"><i class="arrow-down"></i>Drag me to flow through our year</p>
			</div>
			<div class="century-links left">
				<span data-century="jan23" class="century-link">2026 <i>new year</i></span>
				<span data-century="dec19" class="century-link">Dec <i>the yes</i></span>
				<span data-century="nov19" class="century-link">Nov <i>the start</i></span>
			</div>
			<div class="century-links right">
				<span data-century="may15" class="century-link">May <i>halfway</i></span>
				<span data-century="aug27" class="century-link">Aug <i>almost 9</i></span>
				<span data-century="anniversary" class="century-link">1 Year <i>♡</i></span>
			</div>
		</div>
		<div class="dialer-wrapper">
			<ul class="dialer">
				${STOPS.map(stop => `
					<li data-year="${stop.id}" data-period="stop">
						<span>${stop.dial}</span>
					</li>
				`).join('\n\t\t\t')}
				<li class="Today" data-year="Today" data-period="Today">
					<span>Today</span>
				</li>
				<li data-year="${FUTURE.id}" data-period="future">
					<span>${FUTURE.dial}</span>
				</li>
			</ul>
		</div>
	`;
}
