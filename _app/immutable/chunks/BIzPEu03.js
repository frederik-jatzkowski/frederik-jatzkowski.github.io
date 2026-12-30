import{$ as s,B as x,C,E,F as i,K as a,L as o,N as e,R,V,Z,_,et as f,h as p,it as d,j as h,k,m,n as S,rt as y,t as b,tt as t,v,w,x as M,z}from"./D0d8JQmN.js";import"./W7WCI2O_.js";import{r as N,t as D}from"./C5tg3XwI.js";t();var O=e(`<li class="rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-800"> </li>`);function g(e,t){var n=O(),r=z(n,!0);a(()=>k(r,t.keyword)),h(e,n)}var A=e(`<img alt="" loading="lazy"/>`),j=e(`<article><!> <div class="flex grow flex-col p-6"><time class="text-sm text-purple-700"> </time> <h3 class="mt-1 text-2xl font-semibold text-purple-950"><a class="decoration-amber-400 decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0"> </a></h3> <p class="mt-3 mb-6 line-clamp-4 leading-relaxed text-purple-950/80"> </p> <ul class="mt-auto flex flex-wrap gap-2"></ul></div></article>`);function n(e,t){f(t,!0);let n=m(t,`wide`,3,!1);var r=j(),i=o(r),R=e=>{var r=A();a(e=>{_(r,`src`,e),v(r,1,C([`aspect-[1.91] w-full border-b border-purple-100 bg-white object-cover`,n()&&`md:w-1/2 md:border-r md:border-b-0`]))},[()=>b(t.post.heroImage)]),h(e,r)};w(i,e=>{t.post.heroImage&&e(R)});var V=x(i,2),Z=o(V),p=z(Z,!0),y=x(Z,2),N=o(y),D=z(N,!0);d(y);var O=x(y,2),E=z(O,!0),P=x(O,2);M(P,20,()=>t.post.keywords,e=>e,(e,t)=>{g(e,{get keyword(){return t}})}),d(P),d(V),d(r),a(e=>{v(r,1,C([`group relative flex flex-col overflow-hidden rounded-xl bg-white ring-1 ring-purple-200 transition-shadow hover:shadow-xl hover:shadow-purple-900/10 hover:ring-purple-400`,n()&&`md:col-span-2 md:flex-row`])),_(Z,`datetime`,t.post.isoDate),k(p,t.post.displayDate),_(N,`href`,e),k(D,t.post.title),k(E,t.post.intro)},[()=>S(`/blog/[title]`,{title:t.post.identifier})]),h(e,r),s()}var r=function(e){return e.GO=`go`,e.LEAN=`lean`,e.VERIFICATION=`formal verification`,e.ARCHITECTURE=`software architecture`,e.AGENTS=`coding agents`,e.CUDA=`cuda`,e.ALGORITHM=`algorithm engineering`,e.SVELTEKIT=`sveltekit`,e.MAPBOX=`mapbox`,e.POSTGRES=`postgres`,e}(r||{}),P=new Intl.DateTimeFormat(`en-GB`,{dateStyle:`long`,timeZone:`UTC`}),F=class{title;subtitle;date;heroImage;intro;body;keywords;identifier;constructor(e,t,n,r,i,a,o){this.title=e,this.subtitle=t,this.date=n,this.heroImage=r,this.intro=i,this.body=a,this.keywords=o,this.identifier=this.title.replaceAll(` `,`_`)}get isoDate(){return this.date.toISOString().slice(0,10)}get displayDate(){return P.format(this.date)}},I=e(`<pre class="my-6 overflow-x-auto rounded-xl bg-purple-950 p-5 text-sm leading-relaxed text-purple-50" tabindex="0" role="region"><code> </code></pre>`);function L(e,t){f(t,!0);var n=I(),r=o(n),i=z(r,!0);d(n),a(e=>{_(n,`aria-label`,t.label),k(i,e)},[()=>t.code.trim()]),h(e,n),s()}var c=e(`<h2 class="mt-12 mb-4 text-2xl font-semibold text-purple-900 sm:text-3xl"><!></h2>`);function T(e,t){var n=c(),r=o(n);E(r,()=>t.children),d(n),h(e,n)}var B=e(`<ul class="my-5 list-disc space-y-2 pl-6 text-lg leading-relaxed marker:text-amber-500"><!></ul>`);function l(e,t){var n=B(),r=o(n);E(r,()=>t.children),d(n),h(e,n)}var H=e(`My conclusion is simple: <strong>a rule that is not checked is only a suggestion.</strong>`,1),U=e(`A service should only accept entities that own their consistency boundary. If <code>Order</code> does,
	you say so in the code, and the check passes:`,1),ee=e(`It pairs well with <!>, my tool for proving properties of Go code. One keeps the structure in order, the other the
	logic.`,1),te=e(`With Go 1.27.1 or later, describe your layers in a small <code>go-harness.yaml</code> and run:`,1),ne=e(`<li><!></li> <li><!></li>`,1),re=e(`<!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!>`,1),W=new F(`Introducing go-harness`,`What Multi-Million-Line Go Codebases Taught Me About Architecture`,new Date(`2026-12-30`),`media/go-harness/hero.webp`,`I have worked on Go codebases with several million lines of code. At that size, an architecture only
	survives if a machine can check it. go-harness is the tool I built from that experience.`,function(e,t){f(t,!1),p();var n=re(),r=R(n);T(r,{children:(e,t)=>{y();var n=i(`What Changes at Millions of Lines`);h(e,n)},$$slots:{default:!0}});var a=x(r,2);D(a,{children:(e,t)=>{y();var n=i(`In a small service, you can keep the whole architecture in your head. In a codebase with millions
	of lines, nobody can. You constantly work in code you have never seen, written by people you may
	never have met. What helps you then is predictability: if every feature is built the same way, you
	already know your way around.`);h(e,n)},$$slots:{default:!0}});var _=x(a,2);D(_,{children:(e,t)=>{y();var n=i(`Go gives you a lot of freedom in how to structure a project. The compiler prevents import cycles,
	but it has no opinion on where business logic belongs or what a service may accept as input. Teams
	fill that gap with wiki pages and code reviews. Both depend on people remembering the rules, and
	that does not scale. Each small exception looks harmless, and the next person copies it.`);h(e,n)},$$slots:{default:!0}});var k=x(_,2);D(k,{children:(e,t)=>{y();var n=H();y(),h(e,n)},$$slots:{default:!0}});var m=x(k,2);T(m,{children:(e,t)=>{y();var n=i(`Every Declaration Needs a Place`);h(e,n)},$$slots:{default:!0}});var b=x(m,2);D(b,{children:(e,t)=>{y();var n=i(`go-harness checks Go modules with a domain and an application layer. It reads the type-checked
	source and recognizes feature slices, services, entities, values, repositories and use cases. Each
	feature has the same shape:`);h(e,n)},$$slots:{default:!0}});var v=x(b,2);L(v,{label:`Directory layout of a feature slice`,code:`
internal/domain/orders/
├── service.go       operations
├── entity/          state with identity
├── value/           value types
└── repository/      persistence contracts`});var w=x(v,2);D(w,{children:(e,t)=>{y();var n=i(`If a package or declaration has no recognized role, the check fails. Code that should not follow
	these rules, such as infrastructure, has to be listed as an explicit exception. That way, the
	exceptions are visible too.`);h(e,n)},$$slots:{default:!0}});var M=x(w,2);T(M,{children:(e,t)=>{y();var n=i(`Errors That Tell You What to Do`);h(e,n)},$$slots:{default:!0}});var z=x(M,2);D(z,{children:(e,t)=>{y();var n=i(`Take this operation, which looks perfectly fine at first glance:`);h(e,n)},$$slots:{default:!0}});var O=x(z,2);L(O,{label:`Service method in Go`,code:`
// Pay records the payment of an order.
func (Service) Pay(order *ordersentity.Order) { order.Pay() }`});var g=x(O,2);D(g,{children:(e,t)=>{y();var n=i(`go-harness disagrees, and names the position, the rule and the possible fixes:`);h(e,n)},$$slots:{default:!0}});var A=x(g,2);L(A,{label:`Finding reported by go-harness`,code:`
internal/domain/orders/service.go:9:16: [service-aggregate-root]
Pay parameter 1 uses ordersentity.Order;
pass an aggregate root, an ID, or a domain value`});var j=x(A,2);D(j,{children:(e,t)=>{y();var n=U();y(2),h(e,n)},$$slots:{default:!0}});var C=x(j,2);L(C,{label:`Order marked as an aggregate root`,code:`
// Order owns the state of one order.
//
//goharness:domain:rootentity
type Order struct {
    id   int
    paid bool
}`});var E=x(C,2);D(E,{children:(e,t)=>{y();var n=i(`The marker is a single comment, but it turns a silent assumption into a decision that everyone can
	see and review.`);h(e,n)},$$slots:{default:!0}});var P=x(E,2);T(P,{children:(e,t)=>{y();var n=i(`Reviews That Start With the Big Picture`);h(e,n)},$$slots:{default:!0}});var F=x(P,2);D(F,{children:(e,t)=>{y();var n=i(`A large diff shows you hundreds of changed lines, but not what they mean for the design.
	go-harness can print the affected part of the architecture as Markdown: which services, contracts
	and entities a change touches, with links to the source. You see the shape of a change before you
	read its details.`);h(e,n)},$$slots:{default:!0}});var I=x(F,2);T(I,{children:(e,t)=>{y();var n=i(`Coding Agents Need the Same Guardrails`);h(e,n)},$$slots:{default:!0}});var c=x(I,2);D(c,{children:(e,t)=>{y();var n=i(`A coding agent is like a new colleague on their first day, every day. It does not know your
	conventions, and it produces code faster than anyone can review it. In a large codebase, this
	makes unchecked rules an even bigger problem.`);h(e,n)},$$slots:{default:!0}});var B=x(c,2);D(B,{children:(e,t)=>{y();var n=i(`That is why go-harness generates an agent skill from the same configuration that drives the check.
	The agent reads the conventions before it writes code, and the check confirms the result. You can
	also define what an agent may change freely and where it has to ask first, for example before it
	adds a new repository contract.`);h(e,n)},$$slots:{default:!0}});var W=x(B,2);T(W,{children:(e,t)=>{y();var n=i(`Opinionated, but Adoptable`);h(e,n)},$$slots:{default:!0}});var G=x(W,2);D(G,{children:(e,t)=>{y();var n=i(`go-harness is built for services with domain and application layers. If your project is structured
	differently, it is probably not the right tool. Within that style, many rules can be relaxed, and
	you can start with one layer and list everything else as unchecked. It also cannot tell you
	whether your domain model is a good one. That remains our job.`);h(e,n)},$$slots:{default:!0}});var K=x(G,2);D(K,{children:(e,t)=>{y();var n=ee(),r=x(R(n));{let e=Z(()=>S(`/blog/[title]`,{title:`Introducing_go-lean`}));N(r,{get href(){return V(e)},children:(e,t)=>{y();var n=i(`go-lean`);h(e,n)},$$slots:{default:!0}})}y(),h(e,n)},$$slots:{default:!0}});var q=x(K,2);T(q,{children:(e,t)=>{y();var n=i(`Try It Out`);h(e,n)},$$slots:{default:!0}});var J=x(q,2);D(J,{children:(e,t)=>{y();var n=te();y(2),h(e,n)},$$slots:{default:!0}});var Y=x(J,2);L(Y,{label:`Setup commands`,code:`
go get -tool github.com/frederik-jatzkowski/go-harness/cmd/go-harness@latest
go tool go-harness check`});var X=x(Y,2);l(X,{children:(e,t)=>{var n=ne(),r=R(n),a=o(r);N(a,{href:`https://frederik.jatzkow.ski/go-harness/docs/quickstart/`,target:`_blank`,children:(e,t)=>{y();var n=i(`The quickstart builds the example above step by step.`);h(e,n)},$$slots:{default:!0}}),d(r);var s=x(r,2),V=o(s);N(V,{href:`https://github.com/frederik-jatzkowski/go-harness`,target:`_blank`,children:(e,t)=>{y();var n=i(`The source code is on GitHub, and go-harness checks itself.`);h(e,n)},$$slots:{default:!0}}),d(s),h(e,n)},$$slots:{default:!0}});var u=x(X,2);D(u,{children:(e,t)=>{y();var n=i(`The project is open source under the MIT License. If you work on a large Go codebase as well, I
	would love to hear which rules you would want to enforce!`);h(e,n)},$$slots:{default:!0}}),h(e,n),s()},[r.GO,r.ARCHITECTURE,r.AGENTS]),G=e(`From this, go-lean generates a Lean model of <code>Clamp</code> and the formal statement of the law.
	The proof lives in its own file and follows the two comparisons in the Go code:`,1),K=e(`Running <code>go tool go-lean verify</code> lets Lean check the proof. go-lean also checks that the
	theorem really states the declared law and that no unfinished proof is hiding behind it.`,1),q=e(`<li><!>, where
		the scorer is proven to match an independent set of scoring rules for every sequence of rolls.</li> <li><!>, with a proof that the bytecode preserves the meaning of the source expression.</li> <li><!>, inspired by CompCert. It handles recursion, loops, pointers to locals and fixed-size
		arrays.</li>`,1),J=e(`I am not alone with this idea. In December, Anthropic released <!>, a
	new Rust-like language for verifying AI-written code. go-lean takes a different route and brings
	verification to a language that many teams already use.`,1),Y=e(`<li><!></li> <li><!></li>`,1),X=e(`<!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!>`,1),u=new F(`Introducing go-lean`,`Formal Verification for Go Programs in Lean`,new Date(`2026-12-30`),`media/go-lean/hero.webp`,`Over the last weeks, I have been building go-lean, a tool that translates a subset of Go into Lean 4.
	You write the logic in Go, state the laws it must obey right next to the code, and let Lean check the proofs.`,function(e,t){f(t,!1);let n=`https://github.com/frederik-jatzkowski/go-lean`;p();var r=X(),a=R(r);T(a,{children:(e,t)=>{y();var n=i(`Why Tests Are Not Always Enough`);h(e,n)},$$slots:{default:!0}});var V=x(a,2);D(V,{children:(e,t)=>{y();var n=i(`Unit tests check a function for the inputs we thought of. Code reviews catch some of the cases we
	forgot. Both leave gaps: every untested input stays an open question. A proof can close that gap,
	because it covers all inputs that satisfy its preconditions.`);h(e,n)},$$slots:{default:!0}});var Z=x(V,2);D(Z,{children:(e,t)=>{y();var n=i(`The catch is that languages we use in industry, like Go, are hard to verify. Heap memory, side
	effects and concurrency all complicate a formal model. So I built a bridge: keep the critical
	decision logic in a functional subset of Go, translate that subset to Lean automatically, and
	prove things there.`);h(e,n)},$$slots:{default:!0}});var _=x(Z,2);T(_,{children:(e,t)=>{y();var n=i(`A Law Next to the Code`);h(e,n)},$$slots:{default:!0}});var k=x(_,2);D(k,{children:(e,t)=>{y();var n=i(`In go-lean, a law is a comment directive on a function or method. This one says that clamping a
	number always lands between the two bounds, as long as the bounds are in order:`);h(e,n)},$$slots:{default:!0}});var m=x(k,2);L(m,{label:`Clamp function in Go with its law`,get code(){return`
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
}`}});var S=x(m,2);D(S,{children:(e,t)=>{y();var n=G();y(2),h(e,n)},$$slots:{default:!0}});var b=x(S,2);L(b,{label:`Proof of the law in Lean`,code:`
theorem bounds : Laws.bounds := by
  intro x low high ordered
  by_cases below : x < low
  · simp [Clamp, below, ordered]
  · by_cases above : high < x
    · simp [Clamp, below, above, ordered]
    · simpa [Clamp, below, above] using
        And.intro (Int64.not_lt.mp below) (Int64.not_lt.mp above)`});var v=x(b,2);D(v,{children:(e,t)=>{y();var n=K();y(2),h(e,n)},$$slots:{default:!0}});var w=x(v,2);T(w,{children:(e,t)=>{y();var n=i(`How Far Does It Go?`);h(e,n)},$$slots:{default:!0}});var M=x(w,2);D(M,{children:(e,t)=>{y();var n=i(`Clamping a number is a nice start, but I wanted to know whether this holds up for real programs.
	The repository contains several proven examples, including:`);h(e,n)},$$slots:{default:!0}});var z=x(M,2);l(z,{children:(e,t)=>{var r=q(),a=R(r),s=o(a);N(s,{href:`${n}/tree/main/examples/proven/bowling`,target:`_blank`,children:(e,t)=>{y();var n=i(`Ten-pin bowling`);h(e,n)},$$slots:{default:!0}}),y(),d(a);var V=x(a,2),Z=o(V);N(Z,{href:`${n}/tree/main/examples/proven/stack_machine_compiler`,target:`_blank`,children:(e,t)=>{y();var n=i(`A small compiler for a stack machine`);h(e,n)},$$slots:{default:!0}}),y(),d(V);var _=x(V,2),f=o(_);N(f,{href:`${n}/tree/main/examples/proven/c_subset_to_wasm`,target:`_blank`,children:(e,t)=>{y();var n=i(`A compiler from a C subset to WebAssembly`);h(e,n)},$$slots:{default:!0}}),y(),d(_),h(e,r)},$$slots:{default:!0}});var O=x(z,2);D(O,{children:(e,t)=>{y();var n=i(`The C compiler is the one I am most excited about. Its two lowering passes are written in Go, and
	a single Lean theorem connects the source program to the exported WebAssembly function. The parser
	and the binary encoder are outside the proof, so end-to-end tests compare the results with native
	C instead.`);h(e,n)},$$slots:{default:!0}});var g=x(O,2);T(g,{children:(e,t)=>{y();var n=i(`Why Now?`);h(e,n)},$$slots:{default:!0}});var A=x(g,2);D(A,{children:(e,t)=>{y();var n=i(`Writing proofs by hand is slow, and that has kept formal verification out of most projects. LLMs
	change this. They already write a lot of code, and they can write proofs too. The proof for the
	stack machine compiler has about 1,400 lines of Lean, and an LLM helped me complete it within an
	hour.`);h(e,n)},$$slots:{default:!0}});var j=x(A,2);D(j,{children:(e,t)=>{y();var n=i(`This suggests a new division of labor. Humans specify the interfaces and the behavior they want.
	The LLM writes the implementation and has to prove it correct, often finding its own mistakes
	along the way. Lean does not care who wrote the proof, only whether it holds.`);h(e,n)},$$slots:{default:!0}});var C=x(j,2);D(C,{children:(e,t)=>{y();var n=J(),r=x(R(n));N(r,{href:`https://thenewstack.io/anthropic-rattle-verified-language/`,target:`_blank`,children:(e,t)=>{y();var n=i(`Rattle`);h(e,n)},$$slots:{default:!0}}),y(),h(e,n)},$$slots:{default:!0}});var E=x(C,2);T(E,{children:(e,t)=>{y();var n=i(`What It Does Not Do Yet`);h(e,n)},$$slots:{default:!0}});var P=x(E,2);D(P,{children:(e,t)=>{y();var n=i(`Lean checks the laws against the generated model, not against the running Go program. You still
	have to trust that the translation preserves the meaning of the Go code. Proving that is a
	long-term goal. The supported subset is also deliberately small: pointers, raw slices and maps,
	interfaces and ordinary loops have to stay outside the verified core.`);h(e,n)},$$slots:{default:!0}});var F=x(P,2);D(F,{children:(e,t)=>{y();var n=i(`Next, I want to support more Go idioms and better contracts for external libraries. I am also
	working on bootstrapping go-lean, so that parts of the translator are verified with go-lean
	itself.`);h(e,n)},$$slots:{default:!0}});var I=x(F,2);T(I,{children:(e,t)=>{y();var n=i(`Try It Out`);h(e,n)},$$slots:{default:!0}});var c=x(I,2);D(c,{children:(e,t)=>{y();var n=i(`You need Go 1.27.1 or later and Elan, the Lean version manager. Then run this in your Go module:`);h(e,n)},$$slots:{default:!0}});var B=x(c,2);L(B,{label:`Setup commands`,code:`
go get -tool github.com/frederik-jatzkowski/go-lean/cmd/go-lean@latest
go tool go-lean setup
go tool go-lean doctor`});var H=x(B,2);l(H,{children:(e,t)=>{var r=Y(),a=R(r),s=o(a);N(s,{href:`https://frederik.jatzkow.ski/go-lean/docs/quickstart/`,target:`_blank`,children:(e,t)=>{y();var n=i(`The quickstart walks you through your first proof.`);h(e,n)},$$slots:{default:!0}}),d(a);var V=x(a,2),Z=o(V);N(Z,{href:n,target:`_blank`,children:(e,t)=>{y();var n=i(`The source code and all examples are on GitHub.`);h(e,n)},$$slots:{default:!0}}),d(V),h(e,r)},$$slots:{default:!0}});var U=x(H,2);D(U,{children:(e,t)=>{y();var n=i(`The project is young and open source under the MIT License. If you try it, I would love to hear
	what you prove with it!`);h(e,n)},$$slots:{default:!0}}),h(e,r),s()},[r.GO,r.LEAN,r.VERIFICATION]),ie=e(`<li>A sorting-based algorithm</li> <li>A greedy algorithm</li> <li>A genetic algorithm</li>`,1),ae=e(`<li><!></li> <li><!></li>`,1),oe=e(`<!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!>`,1),se=new F(`Talk at Jena University`,`Barcode Layout Optimization in Spatial Transcriptomics`,new Date(`2024-03-01`),`media/mittelerde24/speaking_landscape.jpg`,`I recently had the opportunity to present my research at the 5th Central German Meeting on Bioinformatics,
	hosted by the University of Jena.
	This was a fantastic chance to share the progress and initial findings from my work and to connect
	with other bioinformatics researchers working on related challenges.`,function(e,t){f(t,!1),p();var n=oe(),r=R(n);T(r,{children:(e,t)=>{y();var n=i(`The Problem: Reducing Errors in Barcode Synthesis`);h(e,n)},$$slots:{default:!0}});var a=x(r,2);D(a,{children:(e,t)=>{y();var n=i(`Spatial transcriptomics is a powerful technique for mapping gene expression across tissue samples.
	It relies on applying transcripts to an array with 1024×768 features, where each transcript is
	tagged with a unique DNA barcode. After sequencing, these barcodes are used to trace the spatial
	origin of each transcript.`);h(e,n)},$$slots:{default:!0}});var _=x(a,2);D(_,{children:(e,t)=>{y();var n=i(`However, the process of synthesizing barcodes on such arrays—using photolithography—can introduce
	significant errors. It’s estimated that up to 20% of bases may contain synthesis errors, often due
	to neighbor effects caused by scattered or diffracted light during the synthesis process. These
	errors make it difficult to correctly assign transcripts to their corresponding barcodes,
	complicating the gene expression analysis.`);h(e,n)},$$slots:{default:!0}});var k=x(_,2);T(k,{children:(e,t)=>{y();var n=i(`Our Approach: Optimizing Barcode Layouts`);h(e,n)},$$slots:{default:!0}});var m=x(k,2);D(m,{children:(e,t)=>{y();var n=i(`In my talk, I discussed how our research addresses this problem by focusing on barcode layout
	optimization. The goal is to minimize the similarity between neighboring barcodes, reducing the
	likelihood of synthesis errors affecting adjacent features on the array. This gives rise to a
	complex combinatorial optimization problem.`);h(e,n)},$$slots:{default:!0}});var S=x(m,2);D(S,{children:(e,t)=>{y();var n=i(`We demonstrated that this problem is MaxSNP-hard, meaning it’s computationally challenging to
	solve optimally or even to approximate. While Integer Linear Programming (ILP) formulations could,
	in theory, yield optimal solutions, they are only feasible for very small instances. For larger
	arrays, like the ones used in spatial transcriptomics, we turned to heuristic algorithms capable
	of computing near-optimal layouts.`);h(e,n)},$$slots:{default:!0}});var v=x(S,2);T(v,{children:(e,t)=>{y();var n=i(`Heuristic Solutions and GPU Acceleration`);h(e,n)},$$slots:{default:!0}});var w=x(v,2);D(w,{children:(e,t)=>{y();var n=i(`Our research has developed several heuristic algorithms, including:`);h(e,n)},$$slots:{default:!0}});var M=x(w,2);l(M,{children:(e,t)=>{var n=ie();y(4),h(e,n)},$$slots:{default:!0}});var z=x(M,2);D(z,{children:(e,t)=>{y();var n=i(`The most promising results so far come from the greedy algorithm, which we accelerated using GPU
	processing. This GPU-accelerated approach significantly reduced runtime while still producing
	high-quality layouts. For large-scale arrays with 1024×768 features, the greedy algorithm achieved
	a 35-40% improvement in layout quality over random layouts, with solutions computed in about 15
	seconds. These results suggest that our methods could be applicable to real-world scenarios where
	speed and accuracy are critical.`);h(e,n)},$$slots:{default:!0}});var O=x(z,2);T(O,{children:(e,t)=>{y();var n=i(`Reflections on the Presentation`);h(e,n)},$$slots:{default:!0}});var g=x(O,2);D(g,{children:(e,t)=>{y();var n=i(`The response to my talk was very encouraging. Attendees expressed interest in the potential
	applications of this research to other areas of bioinformatics and gene expression analysis. There
	were also great questions and discussions about possible future directions, including how further
	refinements in the heuristic algorithms might push the performance even higher.`);h(e,n)},$$slots:{default:!0}});var A=x(g,2);D(A,{children:(e,t)=>{y();var n=i(`Presenting at the 5th Central German Meeting on Bioinformatics was a valuable experience, allowing
	me to gain feedback from the broader research community and further develop ideas for the next
	phase of the project. I'm looking forward to exploring additional avenues for improving barcode
	layout optimization and seeing how these methods might impact the field of spatial
	transcriptomics.`);h(e,n)},$$slots:{default:!0}});var j=x(A,2);T(j,{children:(e,t)=>{y();var n=i(`Acknowledgements`);h(e,n)},$$slots:{default:!0}});var C=x(j,2);D(C,{children:(e,t)=>{y();var n=i(`I’d like to express my gratitude to my supervisors, Prof. Dr. Matthias Müller-Hannemann and Dr.
	Steffen Schüler and Antonia Schmidt for the great collaboration. This work would not have been
	possible without their expertise and encouragement.`);h(e,n)},$$slots:{default:!0}});var E=x(C,2);D(E,{children:(e,t)=>{y();var n=i(`Additional Information:`);h(e,n)},$$slots:{default:!0}}),l(x(E,2),{children:(e,t)=>{var n=ae(),r=R(n),a=o(r);N(a,{href:`https://mittelerde-meeting.uni-jena.de/`,target:`_blank`,children:(e,t)=>{y();var n=i(`The website of the 5th Central German Meeting on Bioinformatics.`);h(e,n)},$$slots:{default:!0}}),d(r);var s=x(r,2),_=o(s);{let e=Z(()=>b(`media/mittelerde24/presentation.pdf`));N(_,{get href(){return V(e)},target:`_blank`,children:(e,t)=>{y();var n=i(`The slides of the talk.`);h(e,n)},$$slots:{default:!0}})}d(s),h(e,n)},$$slots:{default:!0}}),h(e,n),s()},[r.ALGORITHM,r.CUDA]),ce=e(`This project, developed for the Kiel University in collaboration with multimedia designer <!>, aims to showcase the intricate
	connections between human societies, environments, and cultures over thousands of years. Our team
	has worked hard to create a portal that both experts and the general public can explore with ease.`,1),le=e(`I'm proud to be part of this project, which not only makes cutting-edge research more accessible
	but also invites users to explore and engage with the complexities of our shared past. You can
	experience it yourself by visiting the portal at <!>.`,1),ue=e(`<!> <!> <!> <!> <!>`,1),de=new F(`Bringing the Past to Life`,`The Launch of the ROOTS Compass Portal`,new Date(`2024-08-22`),`media/roots-compass/map_view.webp`,`I am excited to share the launch of the ROOTS Compass,
    an innovative online platform that offers interactive access
    to the wide range of multidisciplinary research carried out
    by the Cluster of Excellence ROOTS.`,function(e){var t=ue(),n=R(t);D(n,{children:(e,t)=>{y();var n=ce(),r=x(R(n));N(r,{href:`https://anketornow.de/`,target:`_blank`,children:(e,t)=>{y();var n=i(`Anke Tornow`);h(e,n)},$$slots:{default:!0}}),y(),h(e,n)},$$slots:{default:!0}});var r=x(n,2);D(r,{children:(e,t)=>{y();var n=i(`ROOTS Compass provides a unique entry point into the research, allowing users to navigate a
	virtual globe to explore projects spread across continents, from ancient Pompeii to medieval North
	Rhine-Westphalia. By integrating various filters—such as historical periods, scientific
	disciplines, and research methods—users can uncover fascinating interdisciplinary links across
	different projects. Whether you're interested in archaeological excavations, DNA analysis, or
	computer modeling, the portal reveals the rich diversity of approaches used in the research at the
	ROOTS cluster.`);h(e,n)},$$slots:{default:!0}});var a=x(r,2);D(a,{children:(e,t)=>{y();var n=i(`For me, as the software developer for ROOTS Compass, this project has been a rewarding challenge.
	Creating an interactive frontend that integrates geo data visualization with highly connected data
	structures was both exciting and complex. Balancing user-friendly design with the dynamic
	exploration of connected information pushed us to innovate, especially in handling intricate
	project relationships and real-time map performance.`);h(e,n)},$$slots:{default:!0}});var o=x(a,2);D(o,{children:(e,t)=>{y();var n=le(),r=x(R(n));N(r,{target:`_blank`,href:`https://www.roots-compass.org`,children:(e,t)=>{y();var n=i(`www.roots-compass.org`);h(e,n)},$$slots:{default:!0}}),y(),h(e,n)},$$slots:{default:!0}});var s=x(o,2);D(s,{children:(e,t)=>{N(e,{target:`_blank`,href:`https://www.uni-kiel.de/en/details/news/128-roots-compass`,children:(e,t)=>{y();var n=i(`Read the original press release here.`);h(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}}),h(e,t)},[r.SVELTEKIT,r.POSTGRES,r.MAPBOX]),et=e(`Even more exciting, the paper was honored with the Best Paper Award at the conference! This
	achievement marks a major milestone in my professional journey, as the work is primarily derived
	from the results of my bachelor’s thesis. The research was guided by my excellent supervisors, <!> and <!>, from the Data Structures and Efficient Algorithms group at Martin Luther University
	Halle-Wittenberg. I was also fortunate to collaborate with brilliant researchers <!> and Robert Mank, whose contributions were instrumental to our success.`,1),tt=e(`<li>A sorting-based algorithm</li> <li>A greedy algorithm</li> <li>2-OPT-based local search</li> <li>A genetic algorithm</li>`,1),nt=e(`<li><!>.</li> <li><!>.</li> <li><!></li>`,1),rt=e(`<!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!>`,1),Q=[W,u,de,new F(`Publishing my First Paper`,`Barcode Selection and Layout Optimization in Spatial Transcriptomics`,new Date(`2024-07-24`),`media/sea24/photolitography.png`,`I’m thrilled to announce that
	my recent paper, “Barcode Selection and Layout Optimization in Spatial Transcriptomics,” has been
	published in the proceedings of the 22nd International Symposium on Experimental Algorithms (SEA
	2024), which took place in beautiful Vienna, Austria.`,function(e){var t=rt(),n=R(t);D(n,{children:(e,t)=>{y();var n=et(),r=x(R(n));N(r,{href:`https://www.informatik.uni-halle.de/arbeitsgruppen/datenstrukturen/mitarbeiter/muellerh/`,target:`_blank`,children:(e,t)=>{y();var n=i(`Prof. Dr. Matthias Müller-Hannemann`);h(e,n)},$$slots:{default:!0}});var a=x(r,2);N(a,{href:`https://www.informatik.uni-halle.de/arbeitsgruppen/datenstrukturen/mitarbeiter/steffen_schueler/`,target:`_blank`,children:(e,t)=>{y();var n=i(`Dr. Steffen Schüler`);h(e,n)},$$slots:{default:!0}});var o=x(a,2);N(o,{href:`https://www.informatik.uni-halle.de/arbeitsgruppen/datenstrukturen/mitarbeiter/schmidt/`,target:`_blank`,children:(e,t)=>{y();var n=i(`Antonia Schmidt`);h(e,n)},$$slots:{default:!0}}),y(),h(e,n)},$$slots:{default:!0}});var r=x(n,2);T(r,{children:(e,t)=>{y();var n=i(`The Problem: Spatial Transcriptomics and Barcode Layout Optimization`);h(e,n)},$$slots:{default:!0}});var a=x(r,2);D(a,{children:(e,t)=>{y();var n=i(`Our paper addresses a unique and challenging optimization problem in the context of spatial
	transcriptomics, an exciting field that enables high-resolution spatial mapping of gene
	expression. At the heart of this problem is the selection and layout of barcodes—short DNA
	sequences that act as unique identifiers within a two-dimensional microarray. The arrays in
	question are enormous, with typical dimensions of 768×1024, which means over 786,000 barcodes need
	to be placed optimally.`);h(e,n)},$$slots:{default:!0}});var s=x(a,2);D(s,{children:(e,t)=>{y();var n=i(`The goal is to assign barcodes to positions on the microarray in a way that minimizes a
	position-dependent cost function. In essence, we need to solve a very specialized version of the
	quadratic assignment problem (QAP), which is known for its computational complexity. Not only is
	the general QAP difficult, but we also demonstrated that the barcode layout problem is
	MaxSNP-hard, meaning it’s also hard to approximate.`);h(e,n)},$$slots:{default:!0}});var V=x(s,2);T(V,{children:(e,t)=>{y();var n=i(`Approach and Results: Heuristics and CUDA for Faster Runtime`);h(e,n)},$$slots:{default:!0}});var Z=x(V,2);D(Z,{children:(e,t)=>{y();var n=i(`Given the complexity of the problem, exact methods like Integer Linear Programming (ILP) are
	infeasible for large instances—think solving for over 786,000 variables! While ILP can
	theoretically yield optimal results, it’s only applicable to very small-scale cases. To tackle
	realistic, large-scale instances, we developed a set of heuristics, including:`);h(e,n)},$$slots:{default:!0}});var _=x(Z,2);l(_,{children:(e,t)=>{var n=tt();y(6),h(e,n)},$$slots:{default:!0}});var f=x(_,2);D(f,{children:(e,t)=>{y();var n=i(`Among these, we found that a combination of the greedy algorithm and 2-OPT local search yielded
	the best results in terms of both solution quality and runtime. On large-scale arrays, our methods
	achieved an impressive 37% reduction in cost compared to random layouts and computed solutions in
	under 3 minutes. This was made possible thanks to CUDA-based optimizations, which allowed us to
	significantly accelerate runtime by utilizing GPU parallel processing. By offloading computation
	to GPUs, we were able to efficiently handle the large-scale nature of the problem while
	maintaining high-quality results.`);h(e,n)},$$slots:{default:!0}});var p=x(f,2);T(p,{children:(e,t)=>{y();var n=i(`Exploiting Barcode Surplus and Biochemical Constraints`);h(e,n)},$$slots:{default:!0}});var k=x(p,2);D(k,{children:(e,t)=>{y();var n=i(`One particularly interesting aspect of our research was the surplus of barcodes. Since the pool of
	possible barcodes is much larger than the number actually needed, we explored the impact of
	selecting barcodes from this larger set. By incorporating surplus barcodes, we were able to
	significantly improve the layout quality, though this came with a slight increase in runtime.`);h(e,n)},$$slots:{default:!0}});var m=x(k,2);D(m,{children:(e,t)=>{y();var n=i(`Another noteworthy discovery was that biochemical constraints, which limit the barcode design
	space, were actually beneficial for the overall layout cost. These constraints, rather than
	hindering the process, helped reduce complexity in the layout optimization, leading to better
	solutions.`);h(e,n)},$$slots:{default:!0}});var S=x(m,2);T(S,{children:(e,t)=>{y();var n=i(`Conclusion and Looking Ahead`);h(e,n)},$$slots:{default:!0}});var b=x(S,2);D(b,{children:(e,t)=>{y();var n=i(`The journey from my bachelor’s thesis to an award-winning paper has been both challenging and
	rewarding. I’m deeply grateful for the guidance and support from my supervisors and collaborators,
	as well as the opportunity to present this work at SEA 2024 in Vienna. The results of our research
	show promising advances in solving large-scale combinatorial optimization problems, and I’m
	excited about future applications in spatial transcriptomics and beyond.`);h(e,n)},$$slots:{default:!0}}),l(x(b,2),{children:(e,t)=>{var n=nt(),r=R(n),a=o(r);N(a,{href:`https://doi.org/10.4230/LIPIcs.SEA.2024.17`,target:`_blank`,children:(e,t)=>{y();var n=i(`If you’d like to dive deeper into the technical details, you can find the paper in the Leibniz
			International Proceedings in Informatics (LIPIcs) series`);h(e,n)},$$slots:{default:!0}}),y(),d(r);var s=x(r,2),V=o(s);N(V,{href:`https://github.com/uni-halle/BarLay`,target:`_blank`,children:(e,t)=>{y();var n=i(`The CUDA optimized C++ implementations of the algorithms described in the paper can be found
			here`);h(e,n)},$$slots:{default:!0}}),y(),d(s);var Z=x(s,2),_=o(Z);N(_,{href:`https://web.archive.org/web/20240816042159/https://sea2024.univie.ac.at/`,target:`_blank`,children:(e,t)=>{y();var n=i(`Find out more about the SEA24 conference!`);h(e,n)},$$slots:{default:!0}}),d(Z),h(e,n)},$$slots:{default:!0}}),h(e,t)},[r.ALGORITHM,r.CUDA]),se].sort((e,t)=>t.date.getTime()-e.date.getTime()),$=new Map;for(let e of Q)$.set(e.identifier,e);export{g as i,Q as n,n as r,$ as t};