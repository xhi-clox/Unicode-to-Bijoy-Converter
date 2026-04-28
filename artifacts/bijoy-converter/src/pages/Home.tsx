import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { convertToBijoy } from "@/converter";
import { TEST_CASES } from "@/converter/tests";

const SAMPLE_INPUT = "";

export default function Home() {
  const [input, setInput] = useState<string>(SAMPLE_INPUT);
  const [output, setOutput] = useState<string>("");
  const [autoConvert, setAutoConvert] = useState<boolean>(true);
  const { toast } = useToast();

  // Auto-convert on input change.
  useEffect(() => {
    if (!autoConvert) return;
    setOutput(convertToBijoy(input));
  }, [input, autoConvert]);

  // Pre-compute test results so the test panel renders instantly.
  const testResults = useMemo(
    () =>
      TEST_CASES.map((tc) => ({
        ...tc,
        output: convertToBijoy(tc.input),
      })),
    [],
  );

  const handleConvert = () => {
    setOutput(convertToBijoy(input));
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      toast({ title: "Copied", description: "Bijoy text copied to clipboard." });
    } catch {
      toast({
        title: "Copy failed",
        description: "Your browser blocked clipboard access.",
        variant: "destructive",
      });
    }
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
  };

  const handleSwap = () => {
    // Useful for inspecting the encoded output: load it as input.
    setInput(output);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <h1 className="text-2xl font-semibold tracking-tight">
            Unicode Bangla → Bijoy (SutonnyMJ) Converter
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            A rule-based converter that turns standard Unicode Bangla text into
            SutonnyMJ-compatible legacy ASCII encoding.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-6">
        <Tabs defaultValue="convert" className="w-full">
          <TabsList>
            <TabsTrigger value="convert">Convert</TabsTrigger>
            <TabsTrigger value="tests">Test cases</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
          </TabsList>

          <TabsContent value="convert" className="mt-6">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
                  <CardTitle className="text-base">Unicode input</CardTitle>
                  <div className="flex items-center gap-2 text-sm">
                    <Label htmlFor="auto" className="text-muted-foreground">
                      Auto-convert
                    </Label>
                    <Switch
                      id="auto"
                      checked={autoConvert}
                      onCheckedChange={setAutoConvert}
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="এখানে ইউনিকোড বাংলা টেক্সট লিখুন..."
                    className="min-h-[260px] font-sans text-base leading-relaxed"
                    spellCheck={false}
                    dir="auto"
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button onClick={handleConvert}>Convert</Button>
                    <Button variant="outline" onClick={handleClear}>
                      Clear
                    </Button>
                    <Button variant="ghost" onClick={handleSwap}>
                      Use output as input
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
                  <CardTitle className="text-base">
                    Bijoy (SutonnyMJ) output
                  </CardTitle>
                  <Button size="sm" variant="outline" onClick={handleCopy}>
                    Copy
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    value={output}
                    readOnly
                    placeholder="Encoded output will appear here…"
                    className="min-h-[160px] font-mono text-base leading-relaxed"
                    spellCheck={false}
                  />
                  
                  <div className="rounded-md border border-border bg-muted/30 p-4">
                    <Label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      View as SutonnyMJ (Preview)
                    </Label>
                    <div className="font-sutonny min-h-[80px] text-2xl leading-relaxed whitespace-pre-wrap break-normal">
                      {output || <span className="text-muted-foreground/30 font-sans text-sm italic">Preview will appear here...</span>}
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Paste this into a document and apply the{" "}
                    <span className="font-medium">SutonnyMJ</span> font to view
                    it as Bangla.
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="tests" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Built-in regression samples
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-border text-left">
                        <th className="py-2 pr-4 font-medium text-muted-foreground">
                          Description
                        </th>
                        <th className="py-2 pr-4 font-medium text-muted-foreground">
                          Unicode input
                        </th>
                        <th className="py-2 font-medium text-muted-foreground">
                          SutonnyMJ output
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {testResults.map((row, idx) => (
                        <tr
                          key={idx}
                          className="border-b border-border align-top"
                        >
                          <td className="py-2 pr-4 text-muted-foreground">
                            {row.description}
                          </td>
                          <td className="py-2 pr-4 font-sans text-base">
                            {row.input}
                          </td>
                          <td className="py-2 font-mono text-base">
                            {row.output}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="about" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">How it works</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-relaxed">
                <p>
                  This converter implements a small text-rendering pipeline
                  inspired by how OpenType shapers turn Unicode into glyph
                  sequences. The pipeline runs entirely on the client — no
                  external API or library is used for the conversion logic.
                </p>
                <ol className="list-decimal space-y-1 pl-5">
                  <li>
                    <strong>Normalization</strong> — Unicode NFC, plus stripping
                    of zero-width joiners and BOM.
                  </li>
                  <li>
                    <strong>Tokenization</strong> — text is split into Bangla
                    grapheme clusters and verbatim non-Bangla runs.
                  </li>
                  <li>
                    <strong>Cluster analysis</strong> — each cluster is broken
                    into reph, consonants, kars, and modifiers.
                  </li>
                  <li>
                    <strong>Reordering</strong> — pre-base kars (ি, ে, ৈ) move
                    in front of the consonant cluster; ো and ৌ are split into
                    their pre + post halves.
                  </li>
                  <li>
                    <strong>Conjunct mapping</strong> — known precomposed
                    conjuncts (ক্ষ, ত্র, জ্ঞ, …) are replaced with their
                    SutonnyMJ glyphs; ya-phala and ra-phala are detected at the
                    end of conjunct chains.
                  </li>
                  <li>
                    <strong>Final assembly</strong> — pre-kar + consonants +
                    reph + post-kar + modifiers, joined together.
                  </li>
                </ol>
                <div>
                  <p className="font-medium">Known limitations</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-muted-foreground">
                    <li>
                      Only the most common conjuncts are precomposed. Uncommon
                      conjuncts fall back to base + hasant + base, which
                      SutonnyMJ may render as a sequence rather than a single
                      glyph.
                    </li>
                    <li>
                      The converter targets SutonnyMJ specifically; other Bijoy
                      fonts may use slightly different ASCII positions for
                      certain marks.
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
