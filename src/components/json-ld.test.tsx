import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { JsonLd } from "./json-ld";

describe("structured data", () => {
  it("keeps visitor text inside its block and readable for search engines", () => {
    const text = "Useful </script><b>tip</b>";
    const html = renderToStaticMarkup(<JsonLd data={{ text }} />);
    expect(html.match(/<\/script>/g)).toHaveLength(1);
    expect(html).not.toContain("<b>");
    expect(JSON.parse(html.slice(html.indexOf(">") + 1, html.lastIndexOf("</script>")))).toEqual({ text });
  });
});
