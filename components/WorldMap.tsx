
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Claim } from '../types';

interface WorldMapProps {
  claims: Claim[];
  onClaimClick: (claim: Claim) => void;
}

const WorldMap: React.FC<WorldMapProps> = ({ claims, onClaimClick }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = 800;
    const height = 450;
    const projection = d3.geoMercator().scale(125).translate([width / 2, height / 1.5]);
    const path = d3.geoPath().projection(projection);

    const g = svg.append("g");

    d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json").then((data: any) => {
      // Map background land
      g.selectAll("path")
        .data(d3.geoPath()(data.objects.countries as any) as any)
        .enter()
        .append("path")
        .attr("d", path as any)
        .attr("fill", "#D6CFB3")
        .attr("stroke", "#C6BFA3")
        .attr("stroke-width", 0.5);

      // Claim points
      const points = g.selectAll(".claim-point")
        .data(claims)
        .enter()
        .append("g")
        .attr("class", "claim-point")
        .attr("transform", (d) => {
          const coords = projection([d.lng, d.lat]);
          return coords ? `translate(${coords[0]}, ${coords[1]})` : null;
        })
        .style("cursor", "pointer")
        .on("click", (event, d) => onClaimClick(d));

      // Pulse effect
      points.append("circle")
        .attr("r", 10)
        .attr("fill", d => d.score > 70 ? "#B36A5E" : "#D8B26E")
        .attr("opacity", 0.2)
        .append("animate")
        .attr("attributeName", "r")
        .attr("values", "6;14;6")
        .attr("dur", "2.5s")
        .attr("repeatCount", "indefinite");

      points.append("circle")
        .attr("r", 5)
        .attr("fill", d => d.score > 70 ? "#B36A5E" : "#D8B26E")
        .attr("stroke", "#F3EFE7")
        .attr("stroke-width", 1.5);
    });

    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 8])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      });

    svg.call(zoom);

  }, [claims, onClaimClick]);

  return (
    <div className="relative w-full h-[500px] bg-[#F3EFE7] rounded-3xl overflow-hidden shadow-xl border border-[#D6CFB3]">
      <div className="absolute top-6 left-6 z-10">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#3A352F]/40">Investigation Geographic Feed</h3>
      </div>
      <svg
        ref={svgRef}
        viewBox="0 0 800 450"
        className="w-full h-full"
      />
      <div className="absolute bottom-6 left-6 flex gap-6 text-[10px] font-bold uppercase tracking-wider text-[#3A352F]/60">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#B36A5E]"></span> High Risk Area
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#D8B26E]"></span> Active Scrutiny
        </div>
      </div>
    </div>
  );
};

export default WorldMap;
