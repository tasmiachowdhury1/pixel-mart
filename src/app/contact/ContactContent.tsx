"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFacebookF,
    faGithub,
    faInstagram,
    faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import {
    ArrowRight,
    CheckCircle2,
    Clock,
    Mail,
    MapPin,
    MessageSquareText,
    Send,
    Sparkles,
} from "lucide-react";

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.12 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" as const },
    },
};

interface FormValues {
    name: string;
    email: string;
    subject: string;
    message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
    name: "",
    email: "",
    subject: "",
    message: "",
};

const validate = (values: FormValues): FormErrors => {
    const errors: FormErrors = {};

    if (!values.name.trim()) {
        errors.name = "Please enter your name.";
    } else if (values.name.trim().length < 2) {
        errors.name = "Name must be at least 2 characters.";
    }

    if (!values.email.trim()) {
        errors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
        errors.email = "Please enter a valid email address.";
    }

    if (!values.subject.trim()) {
        errors.subject = "Please add a subject.";
    } else if (values.subject.trim().length < 3) {
        errors.subject = "Subject must be at least 3 characters.";
    }

    if (!values.message.trim()) {
        errors.message = "Please write your message.";
    } else if (values.message.trim().length < 10) {
        errors.message = "Message must be at least 10 characters.";
    }

    return errors;
};

const contactCards = [
    {
        icon: Mail,
        label: "Email Us",
        value: "support@pixelmart.com",
        hint: "For support, billing, and general enquiries.",
    },
    {
        icon: MapPin,
        label: "Location",
        value: "Dhaka, Bangladesh",
        hint: "A fully remote team serving creators worldwide.",
    },
    {
        icon: Clock,
        label: "Working Hours",
        value: "Sun – Thu, 9:00 – 18:00 (BST)",
        hint: "We reply to most messages within one business day.",
    },
];

const socials = [
    { name: "X (Twitter)", href: "https://x.com/", icon: faXTwitter },
    { name: "Facebook", href: "https://www.facebook.com/", icon: faFacebookF },
    { name: "Instagram", href: "https://www.instagram.com/", icon: faInstagram },
    { name: "GitHub", href: "https://github.com/", icon: faGithub },
];

const ContactContent = () => {
    const [values, setValues] = useState<FormValues>(initialValues);
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitting, setSubmitting] = useState(false);
    const [sent, setSent] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setValues((prev) => ({ ...prev, [name]: value }));

        if (errors[name as keyof FormValues]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const validationErrors = validate(values);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            toast.error("Please fix the highlighted fields.");
            return;
        }

        try {
            setSubmitting(true);

            // No backend endpoint yet — simulate a successful submission.
            await new Promise((resolve) => setTimeout(resolve, 800));

            setSent(true);
            setValues(initialValues);
            setErrors({});
            toast.success("Message sent! We'll get back to you soon.");
        } catch {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    const inputClasses =
        "w-full rounded-xl border border-[#E8CFF0] bg-[#FFFCFB] px-4 py-3.5 text-sm text-[#401047] outline-none transition duration-300 placeholder:text-[#A69AAF] focus:-translate-y-1 focus:border-[#8F51EA] focus:bg-white focus:shadow-lg focus:shadow-[#59349A]/10 focus:ring-4 focus:ring-[#8F51EA]/10";

    return (
        <main className="relative isolate overflow-hidden bg-[#FDF5F3] px-4 py-16 md:py-24">
            {/* Soft dot texture */}
            <div
                className="pointer-events-none absolute inset-0 -z-10 opacity-40"
                style={{
                    backgroundImage:
                        "radial-gradient(#E8CFF0 1px, transparent 1px)",
                    backgroundSize: "26px 26px",
                    WebkitMaskImage:
                        "radial-gradient(ellipse 70% 60% at 50% 35%, black, transparent)",
                    maskImage:
                        "radial-gradient(ellipse 70% 60% at 50% 35%, black, transparent)",
                }}
                aria-hidden="true"
            />

            {/* Ambient blobs */}
            <motion.div
                animate={{ scale: [1, 1.15, 1], x: [0, 25, 0] }}
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -left-24 top-0 -z-10 h-[250px] w-[250px] rounded-full bg-[#E8CFF0]/60 blur-[65px]"
                aria-hidden="true"
            />

            <motion.div
                animate={{ scale: [1, 1.2, 1], y: [0, -25, 0] }}
                transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-[280px] w-[280px] rounded-full bg-[#D9A94A]/12 blur-[70px]"
                aria-hidden="true"
            />

            <div className="relative mx-auto max-w-6xl">
                {/* Hero */}
                <div className="text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#59349A] shadow-sm"
                    >
                        <Sparkles size={14} className="text-[#D9A94A]" />
                        Get in Touch
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight text-[#401047] sm:text-5xl"
                    >
                        We&apos;d Love to{" "}
                        <span className="bg-gradient-to-r from-[#59349A] via-[#8F51EA] to-[#BE3984] bg-clip-text text-transparent">
                            Hear From You.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77718B] sm:text-base"
                    >
                        Questions about an order, selling on PixelMart, or
                        a partnership idea? Drop us a message and a real
                        human will get back to you.
                    </motion.p>
                </div>

                <div className="mt-12 grid gap-6 lg:grid-cols-5 lg:gap-8">
                    {/* Contact form */}
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative rounded-3xl border border-[#E8CFF0] bg-gradient-to-b from-white to-[#FFFAF8] p-7 shadow-[0_30px_70px_-45px_rgba(64,16,71,0.45)] sm:p-9 lg:col-span-3"
                    >
                        {/* Gold corner accents */}
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -left-2.5 -top-2.5 h-6 w-6 border-l-2 border-t-2 border-[#D9A94A]"
                        />
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-2.5 -top-2.5 h-6 w-6 border-r-2 border-t-2 border-[#D9A94A]"
                        />
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-6 w-6 border-b-2 border-l-2 border-[#D9A94A]"
                        />
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-6 w-6 border-b-2 border-r-2 border-[#D9A94A]"
                        />

                        <div className="mb-7 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3EAFB] text-[#59349A] shadow-sm">
                                <MessageSquareText size={23} />
                            </div>
                            <div>
                                <h2 className="text-xl font-extrabold text-[#401047]">
                                    Send a Message
                                </h2>
                                <p className="text-xs text-[#77718B]">
                                    All fields are required.
                                </p>
                            </div>
                        </div>

                        {sent ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.45 }}
                                className="rounded-2xl border border-[#E8CFF0] bg-[#FDF5F3] p-8 text-center"
                            >
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                                    <CheckCircle2 size={32} />
                                </div>

                                <h3 className="mt-5 text-lg font-extrabold text-[#401047]">
                                    Message received!
                                </h3>

                                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#77718B]">
                                    Thanks for reaching out. Our team will
                                    reply to your inbox within one business
                                    day.
                                </p>

                                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                                    <button
                                        type="button"
                                        onClick={() => setSent(false)}
                                        className="rounded-xl bg-[#401047] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#59349A]"
                                    >
                                        Send another message
                                    </button>

                                    <Link
                                        href="/products"
                                        className="rounded-xl border border-[#E8CFF0] bg-white px-6 py-3 text-sm font-bold text-[#59349A] transition hover:border-[#8F51EA] hover:bg-[#FDF5F3]"
                                    >
                                        Browse Products
                                    </Link>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.form
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                onSubmit={handleSubmit}
                                noValidate
                                className="space-y-5"
                            >
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <motion.div variants={itemVariants}>
                                        <label
                                            htmlFor="contact-name"
                                            className="mb-2 block text-sm font-semibold text-[#401047]"
                                        >
                                            Full Name
                                        </label>

                                        <input
                                            id="contact-name"
                                            name="name"
                                            type="text"
                                            autoComplete="name"
                                            placeholder="Your full name"
                                            value={values.name}
                                            onChange={handleChange}
                                            aria-invalid={Boolean(errors.name)}
                                            className={`${inputClasses} ${errors.name ? "border-red-300 focus:border-red-400 focus:ring-red-100" : ""}`}
                                        />

                                        {errors.name && (
                                            <p className="mt-1.5 text-xs font-medium text-red-500">
                                                {errors.name}
                                            </p>
                                        )}
                                    </motion.div>

                                    <motion.div variants={itemVariants}>
                                        <label
                                            htmlFor="contact-email"
                                            className="mb-2 block text-sm font-semibold text-[#401047]"
                                        >
                                            Email Address
                                        </label>

                                        <input
                                            id="contact-email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            placeholder="you@example.com"
                                            value={values.email}
                                            onChange={handleChange}
                                            aria-invalid={Boolean(errors.email)}
                                            className={`${inputClasses} ${errors.email ? "border-red-300 focus:border-red-400 focus:ring-red-100" : ""}`}
                                        />

                                        {errors.email && (
                                            <p className="mt-1.5 text-xs font-medium text-red-500">
                                                {errors.email}
                                            </p>
                                        )}
                                    </motion.div>
                                </div>

                                <motion.div variants={itemVariants}>
                                    <label
                                        htmlFor="contact-subject"
                                        className="mb-2 block text-sm font-semibold text-[#401047]"
                                    >
                                        Subject
                                    </label>

                                    <input
                                        id="contact-subject"
                                        name="subject"
                                        type="text"
                                        placeholder="What is this about?"
                                        value={values.subject}
                                        onChange={handleChange}
                                        aria-invalid={Boolean(errors.subject)}
                                        className={`${inputClasses} ${errors.subject ? "border-red-300 focus:border-red-400 focus:ring-red-100" : ""}`}
                                    />

                                    {errors.subject && (
                                        <p className="mt-1.5 text-xs font-medium text-red-500">
                                            {errors.subject}
                                        </p>
                                    )}
                                </motion.div>

                                <motion.div variants={itemVariants}>
                                    <label
                                        htmlFor="contact-message"
                                        className="mb-2 block text-sm font-semibold text-[#401047]"
                                    >
                                        Message
                                    </label>

                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        rows={5}
                                        placeholder="Tell us a little more about your question..."
                                        value={values.message}
                                        onChange={handleChange}
                                        aria-invalid={Boolean(errors.message)}
                                        className={`${inputClasses} resize-y ${errors.message ? "border-red-300 focus:border-red-400 focus:ring-red-100" : ""}`}
                                    />

                                    {errors.message && (
                                        <p className="mt-1.5 text-xs font-medium text-red-500">
                                            {errors.message}
                                        </p>
                                    )}
                                </motion.div>

                                <motion.button
                                    variants={itemVariants}
                                    whileHover={{
                                        scale: 1.02,
                                        y: -3,
                                        boxShadow:
                                            "0px 12px 25px rgba(89,52,154,0.25)",
                                    }}
                                    whileTap={{ scale: 0.97 }}
                                    type="submit"
                                    disabled={submitting}
                                    className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#59349A] to-[#401047] py-4 font-bold text-white shadow-lg shadow-[#59349A]/25 transition-all hover:from-[#6B41B5] hover:to-[#59349A] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 group-hover:left-full"
                                    />

                                    {submitting ? (
                                        <>
                                            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                            Sending Message...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={18} />
                                            Send Message
                                            <motion.span
                                                animate={{ x: [0, 5, 0] }}
                                                transition={{
                                                    duration: 1.3,
                                                    repeat: Infinity,
                                                    ease: "easeInOut",
                                                }}
                                            >
                                                <ArrowRight size={19} />
                                            </motion.span>
                                        </>
                                    )}
                                </motion.button>
                            </motion.form>
                        )}
                    </motion.div>

                    {/* Contact info + socials */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="space-y-5 lg:col-span-2"
                    >
                        {contactCards.map((card) => {
                            const Icon = card.icon;

                            return (
                                <motion.div
                                    key={card.label}
                                    variants={itemVariants}
                                    whileHover={{ x: 6 }}
                                    transition={{ duration: 0.3 }}
                                    className="rounded-3xl border border-[#E8CFF0] bg-white p-6 shadow-sm"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3EAFB] text-[#59349A]">
                                            <Icon size={20} />
                                        </div>

                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-wider text-[#BE3984]">
                                                {card.label}
                                            </p>
                                            <p className="mt-1 font-bold text-[#401047]">
                                                {card.value}
                                            </p>
                                            <p className="mt-1 text-xs leading-5 text-[#77718B]">
                                                {card.hint}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}

                        {/* Social links */}
                        <motion.div
                            variants={itemVariants}
                            className="rounded-3xl border border-[#E8CFF0] bg-gradient-to-b from-white to-[#FFFAF8] p-6 shadow-sm"
                        >
                            <h3 className="flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-[#401047]">
                                Follow PixelMart
                                <motion.span
                                    initial={{ width: 0 }}
                                    whileInView={{ width: 32 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                    className="h-1 rounded-full bg-[#D9A94A]"
                                />
                            </h3>

                            <p className="mt-3 text-xs leading-6 text-[#77718B]">
                                Product drops, creator spotlights, and
                                marketplace news — no spam, we promise.
                            </p>

                            <div className="mt-4 flex flex-wrap gap-3">
                                {socials.map((social) => (
                                    <motion.a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        whileHover={{
                                            y: -5,
                                            scale: 1.1,
                                            rotate: 6,
                                        }}
                                        whileTap={{ scale: 0.92 }}
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8CFF0] bg-white text-[#59349A] shadow-sm transition-colors duration-300 hover:border-[#8F51EA] hover:bg-[#8F51EA] hover:text-white"
                                    >
                                        <FontAwesomeIcon
                                            icon={social.icon}
                                            style={{
                                                width: "17px",
                                                height: "17px",
                                            }}
                                        />
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            variants={itemVariants}
                            className="rounded-3xl border border-[#E8CFF0] bg-[#401047] p-6 text-center shadow-sm"
                        >
                            <p className="text-sm font-bold text-white">
                                Looking for seller answers?
                            </p>
                            <p className="mt-2 text-xs leading-5 text-[#E8CFF0]">
                                Our seller guide covers applications,
                                listings, and payouts.
                            </p>

                            <Link
                                href="/become-a-seller"
                                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-[#401047] transition hover:-translate-y-0.5 hover:shadow-lg"
                            >
                                Become a Seller
                                <ArrowRight size={14} />
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
};

export default ContactContent;
