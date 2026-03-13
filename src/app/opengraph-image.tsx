import { ImageResponse } from "next/og";
import { catalogStatLabels } from "@/data/catalog-stats";

export const runtime = "edge";
export const alt = "ClipMarts - The Marketplace for Paperclip AI Agents";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					alignItems: "center",
					background: "linear-gradient(145deg, #09090b 0%, #18181b 50%, #09090b 100%)",
					fontFamily: "system-ui, sans-serif",
				}}
			>
				{/* Top accent line */}
				<div
					style={{
						position: "absolute",
						top: 0,
						left: 0,
						right: 0,
						height: "4px",
						background: "linear-gradient(90deg, #00ff88, #00d4ff, #00ff88)",
					}}
				/>

				{/* Grid pattern overlay */}
				<div
					style={{
						position: "absolute",
						inset: 0,
						opacity: 0.03,
						backgroundImage:
							"linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
						backgroundSize: "60px 60px",
					}}
				/>

				{/* Logo + dot */}
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: "4px",
						fontSize: "64px",
						fontWeight: 800,
						letterSpacing: "-3px",
						color: "#fafafa",
					}}
				>
					ClipMarts
					<div
						style={{
							width: "14px",
							height: "14px",
							borderRadius: "50%",
							background: "#00ff88",
							marginTop: "24px",
						}}
					/>
				</div>

				{/* Tagline */}
				<div
					style={{
						marginTop: "20px",
						fontSize: "28px",
						fontWeight: 500,
						color: "#a1a1aa",
						letterSpacing: "-0.5px",
					}}
				>
					The Marketplace for Paperclip AI Agents
				</div>

				{/* Stats bar */}
				<div
					style={{
						display: "flex",
						gap: "48px",
						marginTop: "48px",
						padding: "20px 40px",
						borderRadius: "16px",
						border: "1px solid rgba(0, 255, 136, 0.15)",
						background: "rgba(0, 255, 136, 0.03)",
					}}
				>
					{[
						[catalogStatLabels.productCount, "Products"],
						[catalogStatLabels.categoryCount, "Categories"],
						["Free & Paid", "Templates"],
					].map(([value, label]) => (
						<div
							key={label}
							style={{
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								gap: "4px",
							}}
						>
							<span
								style={{
									fontSize: "32px",
									fontWeight: 700,
									color: "#00ff88",
								}}
							>
								{value}
							</span>
							<span style={{ fontSize: "16px", color: "#71717a" }}>
								{label}
							</span>
						</div>
					))}
				</div>

				{/* Domain */}
				<div
					style={{
						position: "absolute",
						bottom: "32px",
						fontSize: "18px",
						color: "#52525b",
						letterSpacing: "1px",
					}}
				>
					clipmarts.com
				</div>
			</div>
		),
		{ ...size },
	);
}
