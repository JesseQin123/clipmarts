import { ImageResponse } from "next/og";
import { getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/lib/products";
import type { CategorySlug } from "@/types/product";

export const runtime = "edge";
export const alt = "ClipMarts Category";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const category = getCategoryBySlug(slug);

	if (!category) {
		return new ImageResponse(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					justifyContent: "center",
					alignItems: "center",
					background: "#09090b",
					color: "#fafafa",
					fontSize: "48px",
					fontFamily: "system-ui, sans-serif",
				}}
			>
				Category not found
			</div>,
			{ ...size },
		);
	}

	const productCount = getProductsByCategory(slug as CategorySlug).length;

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
					background:
						"linear-gradient(145deg, #09090b 0%, #18181b 50%, #09090b 100%)",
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

				{/* Category name */}
				<div
					style={{
						fontSize: "60px",
						fontWeight: 800,
						letterSpacing: "-2px",
						color: "#fafafa",
						textAlign: "center",
					}}
				>
					{category.name}
				</div>

				{/* Tagline */}
				<div
					style={{
						marginTop: "16px",
						fontSize: "26px",
						fontWeight: 400,
						color: "#a1a1aa",
						textAlign: "center",
						maxWidth: "700px",
					}}
				>
					{category.tagline}
				</div>

				{/* Product count badge */}
				<div
					style={{
						display: "flex",
						marginTop: "40px",
						padding: "12px 32px",
						borderRadius: "12px",
						border: "1px solid rgba(0, 255, 136, 0.2)",
						background: "rgba(0, 255, 136, 0.05)",
					}}
				>
					<span
						style={{
							fontSize: "28px",
							fontWeight: 700,
							color: "#00ff88",
						}}
					>
						{productCount}
					</span>
					<span
						style={{
							fontSize: "28px",
							fontWeight: 400,
							color: "#71717a",
							marginLeft: "10px",
						}}
					>
						{productCount === 1 ? "product" : "products"}
					</span>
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
