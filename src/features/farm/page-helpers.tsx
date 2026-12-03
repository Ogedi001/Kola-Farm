import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { inquiryHref } from "@/config/site";
export function PageHero({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) { return <section className="soft-grid border-b border-blue-100 bg-[#F5F9FF] py-18 md:py-24"><div className="container max-w-3xl text-center"><p className="eyebrow">{eyebrow}</p><h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#102A43] md:text-5xl">{title}</h1><p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">{copy}</p></div></section>; }
export function InquiryLink({ children, subject }: { children: React.ReactNode; subject: string }) { return <Link href={inquiryHref(subject)} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#1769AA] hover:text-[#102A43]">{children}<ArrowRight size={16}/></Link>; }
