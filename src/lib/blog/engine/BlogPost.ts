import type { AssetPath } from '$app/types';
import type { Component } from 'svelte';
import type Keyword from '../keywords';

const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

export default class BlogPost {
	readonly identifier: string;
	constructor(
		readonly title: string,
		readonly subtitle: string | null,
		readonly date: Date,
		/** Path inside `static`, without a leading slash. */
		readonly heroImage: AssetPath | null,
		readonly intro: string,
		readonly body: Component,
		readonly keywords: Keyword[]
	) {
		this.identifier = this.title.replaceAll(' ', '_');
	}

	get isoDate() {
		return this.date.toISOString().slice(0, 10);
	}

	get displayDate() {
		return DATE_FORMAT.format(this.date);
	}
}
