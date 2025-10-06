<!--
.. title: GuidedMapping Pipeline Example
.. slug: example
.. date: 2025-10-06 14:24:24 UTC
.. is_html: true
-->

<section>
    <h1>GuidedMapping</h1>
    <h2>Data Pipeline Architecture</h2>
    <p><em>A reveal.js presentation with Solarized Light theme</em></p>
    <aside class="notes">
        Welcome! Press 'S' for speaker notes, 'F' for fullscreen, '?' for help
    </aside>
</section>

<section>
    <h2>What is GuidedMapping?</h2>
    <p>A data transformation pipeline implementing the <strong>Eleven Fundamental Data Operations</strong></p>
    <ul>
        <li>Built with TypeScript/Deno</li>
        <li>Functional, testable architecture</li>
        <li>Comprehensive documentation</li>
        <li>Auto-generated visualizations</li>
    </ul>
    <aside class="notes">
        GuidedMapping processes data through 11 sequential operations, each handling a specific transformation concern.
    </aside>
</section>

<section>
    <section data-transition="zoom">
        <h2>The 11 Operations</h2>
        <ol>
            <li>Validation</li>
            <li>Normalization</li>
            <li>Deduplication</li>
            <li>Transformation</li>
            <li>Join/Merge</li>
            <li>Filter/Sort</li>
        </ol>
    </section>

    <section>
        <h2>The 11 Operations (cont.)</h2>
        <ol start="7">
            <li>Aggregation/Window</li>
            <li>Redaction</li>
            <li>Response Construction</li>
            <li>Persistence</li>
            <li>Lineage/Observability</li>
        </ol>
        <aside class="notes">
            Vertical slides (use down arrow) group related content
        </aside>
    </section>
</section>

<section>
    <h2>Code Example</h2>
    <pre><code class="language-typescript">// Validation operation
async function validate(
  input: DataArray,
  ctx: RunContext,
  schema: JSONSchema
): Promise&lt;OperationResult&gt; {
  const validator = new Ajv();
  const validate = validator.compile(schema);

  const validRecords = input.filter(rec =&gt;
    validate(rec)
  );

  return {
    data: validRecords,
    report: {/* ... */}
  };
}</code></pre>
    <aside class="notes">
        All operations follow this signature pattern
    </aside>
</section>

<section>
    <h2>Mermaid Diagrams</h2>
    <pre><code class="language-mermaid">graph LR
    A[Raw Data] --&gt; B[Validation]
    B --&gt; C[Normalization]
    C --&gt; D[Deduplication]
    D --&gt; E[Transformation]
    E --&gt; F[...]
    F --&gt; Z[Output]</code></pre>
    <aside class="notes">
        Mermaid diagrams render beautifully in our docs
    </aside>
</section>

<section data-background="#eee8d5">
    <h2>Data Flow</h2>
    <div style="background: #fdf6e3; padding: 20px; border-left: 5px solid #cb4b16;">
        <p><strong>Input</strong> → <strong>Transform</strong> → <strong>Output</strong></p>
        <p>Each operation:</p>
        <ul>
            <li>Receives array of records</li>
            <li>Returns transformed array + report</li>
            <li>Immutable transformations</li>
            <li>Full lineage tracking</li>
        </ul>
    </div>
</section>

<section>
    <h2>Fragments</h2>
    <p class="fragment" data-fragment-index="1">Content appears incrementally:</p>
    <ul>
        <li class="fragment" data-fragment-index="2">First bullet</li>
        <li class="fragment" data-fragment-index="3">Second bullet</li>
        <li class="fragment" data-fragment-index="4">Third bullet</li>
    </ul>
    <p class="fragment highlight-orange" data-fragment-index="5"><strong>This highlights in orange!</strong></p>
    <aside class="notes">
        Fragments create step-by-step reveals
    </aside>
</section>

<section>
    <h2>Tables</h2>
    <table>
        <thead>
            <tr>
                <th>Operation</th>
                <th>Category</th>
                <th>Purpose</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Validation</td>
                <td>Data Quality</td>
                <td>Schema validation</td>
            </tr>
            <tr>
                <td>Normalization</td>
                <td>Data Quality</td>
                <td>Field standardization</td>
            </tr>
            <tr>
                <td>Redaction</td>
                <td>Data Security</td>
                <td>PII masking</td>
            </tr>
            <tr>
                <td>Persistence</td>
                <td>Data Delivery</td>
                <td>File output</td>
            </tr>
        </tbody>
    </table>
</section>

<section>
    <h2>Images</h2>
    <img src="https://via.placeholder.com/600x300/fdf6e3/657b83?text=Pipeline+Architecture"
         alt="Pipeline Architecture" class="plain">
    <aside class="notes">
        Images can be styled with classes like "plain"
    </aside>
</section>

<section>
    <section>
        <h2>Nested Slides</h2>
        <p>Use horizontal slides (left/right arrows)</p>
        <p>Use vertical slides (down arrow)</p>
    </section>

    <section>
        <h2>Vertical Slide 1</h2>
        <p>This is a sub-slide</p>
        <p>Press down ↓ for more</p>
    </section>

    <section>
        <h2>Vertical Slide 2</h2>
        <p>Press up ↑ to go back</p>
        <p>Or right → to continue main flow</p>
    </section>
</section>

<section>
    <h2>Text Styling</h2>
    <p><strong>Bold text in orange</strong></p>
    <p><em>Italic text</em></p>
    <p><span class="text-blue">Blue text</span></p>
    <p><span class="text-green">Green text</span></p>
    <p><span class="text-small">Small text</span></p>
</section>

<section>
    <h2>Blockquotes</h2>
    <blockquote>
        <p>"The best way to predict the future is to invent it."</p>
        <p>— Alan Kay</p>
    </blockquote>
    <aside class="notes">
        Blockquotes have Solarized Light styling
    </aside>
</section>

<section>
    <h2>Lists</h2>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        <div>
            <p>Unordered:</p>
            <ul>
                <li>Item one</li>
                <li>Item two
                    <ul>
                        <li>Nested item</li>
                        <li>Another nested</li>
                    </ul>
                </li>
            </ul>
        </div>
        <div>
            <p>Ordered:</p>
            <ol>
                <li>First</li>
                <li>Second</li>
                <li>Third</li>
            </ol>
        </div>
    </div>
</section>

<section>
    <h2>Keyboard Shortcuts</h2>
    <table>
        <thead>
            <tr>
                <th>Key</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>←</strong> / <strong>→</strong></td>
                <td>Navigate horizontal</td>
            </tr>
            <tr>
                <td><strong>↑</strong> / <strong>↓</strong></td>
                <td>Navigate vertical</td>
            </tr>
            <tr>
                <td><strong>ESC</strong></td>
                <td>Slide overview</td>
            </tr>
            <tr>
                <td><strong>S</strong></td>
                <td>Speaker notes</td>
            </tr>
            <tr>
                <td><strong>F</strong></td>
                <td>Fullscreen</td>
            </tr>
            <tr>
                <td><strong>?</strong></td>
                <td>Help overlay</td>
            </tr>
        </tbody>
    </table>
    <aside class="notes">
        These shortcuts make navigation intuitive
    </aside>
</section>

<section>
    <h2>Speaker Notes</h2>
    <p>Press <strong>'S'</strong> to open speaker view</p>
    <p>The speaker window shows:</p>
    <ul>
        <li>Current slide</li>
        <li>Next slide</li>
        <li>Speaker notes</li>
        <li>Timer</li>
    </ul>
    <aside class="notes">
        This text only appears in speaker notes! Perfect for presentation prep.
    </aside>
</section>

<section>
    <h2>Export to PDF</h2>
    <p>Add <code>?print-pdf</code> to URL:</p>
    <pre><code>http://localhost:8000/slides/test/example/?print-pdf</code></pre>
    <p>Then print to PDF from browser</p>
    <aside class="notes">
        PDF export preserves all styling and layout
    </aside>
</section>

<section>
    <h2>Solarized Colors</h2>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; font-size: 0.6em;">
        <div>
            <p><strong>Base Colors:</strong></p>
            <ul style="list-style: none;">
                <li><span style="background: #002b36; color: #fdf6e3; padding: 5px;">base03</span></li>
                <li><span style="background: #073642; color: #fdf6e3; padding: 5px;">base02</span></li>
                <li><span style="background: #586e75; color: #fdf6e3; padding: 5px;">base01</span></li>
                <li><span style="background: #657b83; color: #fdf6e3; padding: 5px;">base00</span></li>
            </ul>
        </div>
        <div>
            <p><strong>Accents:</strong></p>
            <ul style="list-style: none;">
                <li><span style="background: #b58900; color: #fdf6e3; padding: 5px;">yellow</span></li>
                <li><span style="background: #cb4b16; color: #fdf6e3; padding: 5px;">orange</span></li>
                <li><span style="background: #268bd2; color: #fdf6e3; padding: 5px;">blue</span></li>
                <li><span style="background: #2aa198; color: #fdf6e3; padding: 5px;">cyan</span></li>
            </ul>
        </div>
    </div>
</section>

<section>
    <h2>Thank You!</h2>
    <p>Questions?</p>
    <div style="margin-top: 50px; font-size: 0.7em; color: #93a1a1;">
        <p><strong>GuidedMapping Documentation</strong></p>
        <p><a href="https://github.com/rpapub/GuidedMapping">GitHub Repository</a> | <a href="/">Documentation</a></p>
    </div>
    <aside class="notes">
        End of presentation. Press ESC to see slide overview.
    </aside>
</section>
