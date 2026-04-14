import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const skillData = [
  { name: "Python", level: 90 },
  { name: "Machine Learning", level: 85 },
  { name: "Deep Learning", level: 75 },
  { name: "NLP", level: 80 },
  { name: "Data Science", level: 78 },
];

export default function SkillChart() {
  const svgRef = useRef<SVGSVGElement>(null);
  const { ref, isVisible } = useScrollAnimation();
  const drawn = useRef(false);

  useEffect(() => {
    if (!isVisible || !svgRef.current || drawn.current) return;
    drawn.current = true;

    const svg = d3.select(svgRef.current);
    const width = svgRef.current.clientWidth;
    const height = 320;
    const margin = { top: 20, right: 30, bottom: 40, left: 120 };

    svg.attr("viewBox", `0 0 ${width} ${height}`);

    const x = d3.scaleLinear().domain([0, 100]).range([margin.left, width - margin.right]);
    const y = d3
      .scaleBand()
      .domain(skillData.map((d) => d.name))
      .range([margin.top, height - margin.bottom])
      .padding(0.35);

    // Get computed styles for theming
    const styles = getComputedStyle(document.documentElement);
    const fg = styles.getPropertyValue("--muted-foreground").trim();
    const textColor = `hsl(${fg})`;

    svg
      .append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x).ticks(5).tickFormat((d) => `${d}%`))
      .call((g) => g.select(".domain").remove())
      .call((g) => g.selectAll("text").attr("fill", textColor).style("font-size", "12px"))
      .call((g) => g.selectAll("line").attr("stroke", textColor).attr("opacity", 0.2));

    svg
      .append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(y).tickSize(0))
      .call((g) => g.select(".domain").remove())
      .call((g) => g.selectAll("text").attr("fill", textColor).style("font-size", "13px").style("font-weight", "500"));

    // Gradient
    const defs = svg.append("defs");
    const grad = defs.append("linearGradient").attr("id", "bar-grad");
    grad.append("stop").attr("offset", "0%").attr("stop-color", "hsl(234 89% 63%)");
    grad.append("stop").attr("offset", "100%").attr("stop-color", "hsl(187 92% 50%)");

    // Bars with animation
    svg
      .selectAll(".bar")
      .data(skillData)
      .join("rect")
      .attr("class", "bar")
      .attr("x", margin.left)
      .attr("y", (d) => y(d.name)!)
      .attr("height", y.bandwidth())
      .attr("rx", 8)
      .attr("fill", "url(#bar-grad)")
      .attr("width", 0)
      .transition()
      .duration(1000)
      .delay((_, i) => i * 150)
      .attr("width", (d) => x(d.level) - margin.left);

    // Labels
    svg
      .selectAll(".label")
      .data(skillData)
      .join("text")
      .attr("class", "label")
      .attr("x", margin.left)
      .attr("y", (d) => y(d.name)! + y.bandwidth() / 2)
      .attr("dy", "0.35em")
      .attr("dx", 8)
      .attr("fill", "white")
      .style("font-size", "12px")
      .style("font-weight", "600")
      .style("opacity", 0)
      .text((d) => `${d.level}%`)
      .transition()
      .duration(800)
      .delay((_, i) => i * 150 + 500)
      .style("opacity", 1);
  }, [isVisible]);

  return (
    <section className="section-padding bg-surface">
      <div ref={ref} className={`max-w-4xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          Skill <span className="gradient-text">Proficiency</span>
        </h2>
        <div className="rounded-2xl bg-card p-4 sm:p-8 shadow-sm border border-border">
          <svg ref={svgRef} className="w-full" style={{ minHeight: 320 }} />
        </div>
      </div>
    </section>
  );
}
