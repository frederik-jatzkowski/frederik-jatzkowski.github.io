<script lang="ts">
	import Code from '#lib/shared/presentation/Code.svelte';
	import A from '#lib/shared/presentation/typography/A.svelte';
	import H2 from '#lib/shared/presentation/typography/H2.svelte';
	import P from '#lib/shared/presentation/typography/P.svelte';
	import Ul from '#lib/shared/presentation/typography/Ul.svelte';

	const REPO = 'https://github.com/frederik-jatzkowski/go-lean';

	const GO_EXAMPLE = `
//golean:verify bounds : ∀ x low high : Int64, low ≤ high →
//golean:verify+   low ≤ Clamp x low high ∧ Clamp x low high ≤ high
func Clamp(x, low, high int64) int64 {
	if x < low {
		return low
	}
	if x > high {
		return high
	}
	return x
}`.replaceAll('\t', '    ');

	const LEAN_EXAMPLE = `
theorem bounds : Laws.bounds := by
  intro x low high ordered
  by_cases below : x < low
  · simp [Clamp, below, ordered]
  · by_cases above : high < x
    · simp [Clamp, below, above, ordered]
    · simpa [Clamp, below, above] using
        And.intro (Int64.not_lt.mp below) (Int64.not_lt.mp above)`;

	const SETUP = `
go get -tool github.com/frederik-jatzkowski/go-lean/cmd/go-lean@latest
go tool go-lean setup
go tool go-lean doctor`;
</script>

<H2>Why Tests Are Not Always Enough</H2>
<P>
	Unit tests check a function for the inputs we thought of. Code reviews catch some of the cases we
	forgot. Both leave gaps: every untested input stays an open question. A proof can close that gap,
	because it covers all inputs that satisfy its preconditions.
</P>
<P>
	The catch is that languages we use in industry, like Go, are hard to verify. Heap memory, side
	effects and concurrency all complicate a formal model. So I built a bridge: keep the critical
	decision logic in a functional subset of Go, translate that subset to Lean automatically, and
	prove things there.
</P>

<H2>A Law Next to the Code</H2>
<P>
	In go-lean, a law is a comment directive on a function or method. This one says that clamping a
	number always lands between the two bounds, as long as the bounds are in order:
</P>
<Code label="Clamp function in Go with its law" code={GO_EXAMPLE} />
<P>
	From this, go-lean generates a Lean model of <code>Clamp</code> and the formal statement of the law.
	The proof lives in its own file and follows the two comparisons in the Go code:
</P>
<Code label="Proof of the law in Lean" code={LEAN_EXAMPLE} />
<P>
	Running <code>go tool go-lean verify</code> lets Lean check the proof. go-lean also checks that the
	theorem really states the declared law and that no unfinished proof is hiding behind it.
</P>

<H2>How Far Does It Go?</H2>
<P>
	Clamping a number is a nice start, but I wanted to know whether this holds up for real programs.
	The repository contains several proven examples, including:
</P>
<Ul>
	<li>
		<A href={`${REPO}/tree/main/examples/proven/bowling`} target="_blank">Ten-pin bowling</A>, where
		the scorer is proven to match an independent set of scoring rules for every sequence of rolls.
	</li>
	<li>
		<A href={`${REPO}/tree/main/examples/proven/stack_machine_compiler`} target="_blank">
			A small compiler for a stack machine
		</A>, with a proof that the bytecode preserves the meaning of the source expression.
	</li>
	<li>
		<A href={`${REPO}/tree/main/examples/proven/c_subset_to_wasm`} target="_blank">
			A compiler from a C subset to WebAssembly
		</A>, inspired by CompCert. It handles recursion, loops, pointers to locals and fixed-size
		arrays.
	</li>
</Ul>
<P>
	The C compiler is the one I am most excited about. Its two lowering passes are written in Go, and
	a single Lean theorem connects the source program to the exported WebAssembly function. The parser
	and the binary encoder are outside the proof, so end-to-end tests compare the results with native
	C instead.
</P>

<H2>Why Now?</H2>
<P>
	Writing proofs by hand is slow, and that has kept formal verification out of most projects. LLMs
	change this. They already write a lot of code, and they can write proofs too. The proof for the
	stack machine compiler has about 1,400 lines of Lean, and an LLM helped me complete it within an
	hour.
</P>
<P>
	This suggests a new division of labor. Humans specify the interfaces and the behavior they want.
	The LLM writes the implementation and has to prove it correct, often finding its own mistakes
	along the way. Lean does not care who wrote the proof, only whether it holds.
</P>
<P>
	I am not alone with this idea. In December, Anthropic released
	<A href="https://thenewstack.io/anthropic-rattle-verified-language/" target="_blank">Rattle</A>, a
	new Rust-like language for verifying AI-written code. go-lean takes a different route and brings
	verification to a language that many teams already use.
</P>

<H2>What It Does Not Do Yet</H2>
<P>
	Lean checks the laws against the generated model, not against the running Go program. You still
	have to trust that the translation preserves the meaning of the Go code. Proving that is a
	long-term goal. The supported subset is also deliberately small: pointers, raw slices and maps,
	interfaces and ordinary loops have to stay outside the verified core.
</P>
<P>
	Next, I want to support more Go idioms and better contracts for external libraries. I am also
	working on bootstrapping go-lean, so that parts of the translator are verified with go-lean
	itself.
</P>

<H2>Try It Out</H2>
<P>
	You need Go 1.27.1 or later and Elan, the Lean version manager. Then run this in your Go module:
</P>
<Code label="Setup commands" code={SETUP} />
<Ul>
	<li>
		<A href="https://frederik.jatzkow.ski/go-lean/docs/quickstart/" target="_blank">
			The quickstart walks you through your first proof.
		</A>
	</li>
	<li>
		<A href={REPO} target="_blank">The source code and all examples are on GitHub.</A>
	</li>
</Ul>
<P>
	The project is young and open source under the MIT License. If you try it, I would love to hear
	what you prove with it!
</P>
