import { ImageResponse } from "next/og";
import { getProductBySlug } from "@/lib/products";
import { categories } from "@/data/categories";

export const runtime = "edge";
export const alt = "ClipMarts Product";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const product = getProductBySlug(slug);

	if (!product) {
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
				Product not found
			</div>,
			{ ...size },
		);
	}

	const category = categories.find((c) => c.slug === product.category);
	const priceLabel = product.price === 0 ? "Free" : `$${product.price}`;

	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					padding: "60px 80px",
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

				{/* Category badge */}
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: "12px",
					}}
				>
					<div
						style={{
							padding: "6px 16px",
							borderRadius: "9999px",
							border: "1px solid rgba(0, 255, 136, 0.3)",
							background: "rgba(0, 255, 136, 0.08)",
							fontSize: "16px",
							fontWeight: 600,
							color: "#00ff88",
						}}
					>
						{category?.name ?? "Product"}
					</div>
				</div>

				{/* Product name */}
				<div
					style={{
						marginTop: "28px",
						fontSize: "56px",
						fontWeight: 800,
						letterSpacing: "-2px",
						color: "#fafafa",
						lineHeight: 1.1,
						maxWidth: "900px",
					}}
				>
					{product.name}
				</div>

				{/* Tagline */}
				<div
					style={{
						marginTop: "16px",
						fontSize: "24px",
						fontWeight: 400,
						color: "#a1a1aa",
						lineHeight: 1.4,
						maxWidth: "800px",
					}}
				>
					{product.tagline}
				</div>

				{/* Price + domain row */}
				<div
					style={{
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						marginTop: "auto",
					}}
				>
					<div
						style={{
							fontSize: "40px",
							fontWeight: 700,
							color: "#00ff88",
						}}
					>
						{priceLabel}
					</div>
					<div
						style={{
							fontSize: "18px",
							color: "#52525b",
							letterSpacing: "1px",
						}}
					>
						clipmarts.com
					</div>
				</div>
			</div>
		),
		{ ...size },
	);
}
