import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
	title: "Contact Us",
	description:
		"Get in touch with ClipMarts support. We're here to help with product questions, payment issues, and more.",
	alternates: {
		canonical: "https://clipmarts.com/contact",
	},
};

export default function ContactPage() {
	return (
		<Container className="py-16 md:py-24">
			<div className="mx-auto max-w-lg">
				<h1 className="text-3xl font-bold tracking-tight md:text-4xl">
					Contact Us
				</h1>
				<p className="mt-3 text-muted-foreground">
					Have a question or need help? Send us a message and we&apos;ll get
					back to you within 24 hours.
				</p>

				<div className="mt-8">
					<ContactForm />
				</div>
			</div>
		</Container>
	);
}
