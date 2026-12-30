<script lang="ts">
	import { resolve } from '$app/paths';
	import Code from '#lib/shared/presentation/Code.svelte';
	import A from '#lib/shared/presentation/typography/A.svelte';
	import H2 from '#lib/shared/presentation/typography/H2.svelte';
	import P from '#lib/shared/presentation/typography/P.svelte';
	import Ul from '#lib/shared/presentation/typography/Ul.svelte';

	const DOCS = 'https://frederik.jatzkow.ski/go-harness';

	const LAYOUT = `
internal/domain/orders/
├── service.go       operations
├── entity/          state with identity
├── value/           value types
└── repository/      persistence contracts`;

	const SERVICE = `
// Pay records the payment of an order.
func (Service) Pay(order *ordersentity.Order) { order.Pay() }`;

	const FINDING = `
internal/domain/orders/service.go:9:16: [service-aggregate-root]
Pay parameter 1 uses ordersentity.Order;
pass an aggregate root, an ID, or a domain value`;

	const ROOT = `
// Order owns the state of one order.
//
//goharness:domain:rootentity
type Order struct {
    id   int
    paid bool
}`;

	const SETUP = `
go get -tool github.com/frederik-jatzkowski/go-harness/cmd/go-harness@latest
go tool go-harness check`;
</script>

<H2>What Changes at Millions of Lines</H2>
<P>
	In a small service, you can keep the whole architecture in your head. In a codebase with millions
	of lines, nobody can. You constantly work in code you have never seen, written by people you may
	never have met. What helps you then is predictability: if every feature is built the same way, you
	already know your way around.
</P>
<P>
	Go gives you a lot of freedom in how to structure a project. The compiler prevents import cycles,
	but it has no opinion on where business logic belongs or what a service may accept as input. Teams
	fill that gap with wiki pages and code reviews. Both depend on people remembering the rules, and
	that does not scale. Each small exception looks harmless, and the next person copies it.
</P>
<P>
	My conclusion is simple: <strong>a rule that is not checked is only a suggestion.</strong>
</P>

<H2>Every Declaration Needs a Place</H2>
<P>
	go-harness checks Go modules with a domain and an application layer. It reads the type-checked
	source and recognizes feature slices, services, entities, values, repositories and use cases. Each
	feature has the same shape:
</P>
<Code label="Directory layout of a feature slice" code={LAYOUT} />
<P>
	If a package or declaration has no recognized role, the check fails. Code that should not follow
	these rules, such as infrastructure, has to be listed as an explicit exception. That way, the
	exceptions are visible too.
</P>

<H2>Errors That Tell You What to Do</H2>
<P>Take this operation, which looks perfectly fine at first glance:</P>
<Code label="Service method in Go" code={SERVICE} />
<P>go-harness disagrees, and names the position, the rule and the possible fixes:</P>
<Code label="Finding reported by go-harness" code={FINDING} />
<P>
	A service should only accept entities that own their consistency boundary. If <code>Order</code> does,
	you say so in the code, and the check passes:
</P>
<Code label="Order marked as an aggregate root" code={ROOT} />
<P>
	The marker is a single comment, but it turns a silent assumption into a decision that everyone can
	see and review.
</P>

<H2>Reviews That Start With the Big Picture</H2>
<P>
	A large diff shows you hundreds of changed lines, but not what they mean for the design.
	go-harness can print the affected part of the architecture as Markdown: which services, contracts
	and entities a change touches, with links to the source. You see the shape of a change before you
	read its details.
</P>

<H2>Coding Agents Need the Same Guardrails</H2>
<P>
	A coding agent is like a new colleague on their first day, every day. It does not know your
	conventions, and it produces code faster than anyone can review it. In a large codebase, this
	makes unchecked rules an even bigger problem.
</P>
<P>
	That is why go-harness generates an agent skill from the same configuration that drives the check.
	The agent reads the conventions before it writes code, and the check confirms the result. You can
	also define what an agent may change freely and where it has to ask first, for example before it
	adds a new repository contract.
</P>

<H2>Opinionated, but Adoptable</H2>
<P>
	go-harness is built for services with domain and application layers. If your project is structured
	differently, it is probably not the right tool. Within that style, many rules can be relaxed, and
	you can start with one layer and list everything else as unchecked. It also cannot tell you
	whether your domain model is a good one. That remains our job.
</P>
<P>
	It pairs well with <A href={resolve('/blog/[title]', { title: 'Introducing_go-lean' })}>
		go-lean
	</A>, my tool for proving properties of Go code. One keeps the structure in order, the other the
	logic.
</P>

<H2>Try It Out</H2>
<P>
	With Go 1.27.1 or later, describe your layers in a small <code>go-harness.yaml</code> and run:
</P>
<Code label="Setup commands" code={SETUP} />
<Ul>
	<li>
		<A href={`${DOCS}/docs/quickstart/`} target="_blank">
			The quickstart builds the example above step by step.
		</A>
	</li>
	<li>
		<A href="https://github.com/frederik-jatzkowski/go-harness" target="_blank">
			The source code is on GitHub, and go-harness checks itself.
		</A>
	</li>
</Ul>
<P>
	The project is open source under the MIT License. If you work on a large Go codebase as well, I
	would love to hear which rules you would want to enforce!
</P>
