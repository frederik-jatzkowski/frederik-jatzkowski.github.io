import Keyword from '#lib/blog/keywords/index.ts';
import BlogPost from '../../engine/BlogPost';
import Post from './Post.svelte';

const MITTELERDE24_POST = new BlogPost(
	'Talk at Jena University',
	'Barcode Layout Optimization in Spatial Transcriptomics',
	new Date('2024-03-01'),
	'media/mittelerde24/speaking_landscape.jpg',
	`I recently had the opportunity to present my research at the 5th Central German Meeting on Bioinformatics,
	hosted by the University of Jena.
	This was a fantastic chance to share the progress and initial findings from my work and to connect
	with other bioinformatics researchers working on related challenges.`,
	Post,
	[Keyword.ALGORITHM, Keyword.CUDA]
);

export default MITTELERDE24_POST;
