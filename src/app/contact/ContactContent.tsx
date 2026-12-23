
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

            {/* Background dot texture */}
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

            {/* Ambient background glow */}
            <motion.div
                animate={{
                    scale: [1, 1.25, 1],
                    x: [0, 35, 0],
                    y: [0, 25, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -left-32 top-10 -z-10 h-[320px] w-[320px] rounded-full bg-[#8F51EA]/15 blur-[85px]"
                aria-hidden="true"
            />

            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    x: [0, -30, 0],
                    y: [0, -25, 0],
                }}
                transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-[350px] w-[350px] rounded-full bg-[#D9A94A]/15 blur-[90px]"
                aria-hidden="true"
            />

            {/* Flowing decorative lines */}
            <svg
                className="pointer-events-none absolute left-0 top-32 -z-10 hidden h-[400px] w-full opacity-40 lg:block"
                viewBox="0 0 1440 400"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <motion.path
                    d="M-100 250 C200 50 350 400 650 200 S1100 50 1540 250"
                    stroke="#8F51EA"
                    strokeWidth="1.5"
                    strokeDasharray="8 12"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.7 }}
                    transition={{
                        duration: 3,
                        ease: "easeInOut",
                    }}
                />

                <motion.path
                    d="M-100 300 C250 100 400 450 700 250 S1150 100 1540 300"
                    stroke="#D9A94A"
                    strokeWidth="1"
                    strokeDasharray="4 14"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.65 }}
                    transition={{
                        duration: 3.5,
                        delay: 0.3,
                        ease: "easeInOut",
                    }}
                />
            </svg>

            {/* Floating decorative message icons */}
            <motion.div
                animate={{
                    y: [0, -18, 0],
                    rotate: [-8, 5, -8],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute left-[6%] top-[15%] hidden h-14 w-14 items-center justify-center rounded-2xl border border-[#E8CFF0] bg-white/80 text-[#59349A] shadow-lg shadow-[#59349A]/10 backdrop-blur-md lg:flex"
                aria-hidden="true"
            >
                <Mail size={25} />
            </motion.div>

            <motion.div
                animate={{
                    y: [0, 16, 0],
                    rotate: [8, -8, 8],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute right-[7%] top-[32%] hidden h-12 w-12 items-center justify-center rounded-2xl border border-[#E8CFF0] bg-white/80 text-[#D9A94A] shadow-lg shadow-[#D9A94A]/10 backdrop-blur-md lg:flex"
                aria-hidden="true"
            >
                <Send size={21} />
            </motion.div>

            <motion.div
                animate={{
                    y: [0, -12, 0],
                    rotate: [0, 180, 360],
                }}
                transition={{
                    y: {
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    },
                    rotate: {
                        duration: 18,
                        repeat: Infinity,
                        ease: "linear",
                    },
                }}
                className="pointer-events-none absolute bottom-[16%] left-[10%] hidden text-[#8F51EA]/40 lg:block"
                aria-hidden="true"
            >
                <Sparkles size={32} />
            </motion.div>

            {/* Floating orbit dots */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{
                    duration: 22,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="pointer-events-none absolute right-[10%] bottom-[12%] hidden h-24 w-24 rounded-full border border-dashed border-[#8F51EA]/30 lg:block"
                aria-hidden="true"
            >
                <span className="absolute -left-1 top-1/2 h-3 w-3 rounded-full bg-[#D9A94A] shadow-md shadow-[#D9A94A]/30" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#8F51EA]" />
            </motion.div>

            <div className="relative mx-auto max-w-6xl">

                {/* Hero */}
                <div className="relative text-center">

                    <motion.p
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8CFF0] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#59349A] shadow-sm"
                    >
                        <motion.span
                            animate={{ rotate: [0, 15, -15, 0] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                            }}
                        >
                            <Sparkles size={14} className="text-[#D9A94A]" />
                        </motion.span>
                        Get in Touch
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut",
                        }}
                        className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight text-[#401047] sm:text-5xl"
                    >
                        We&apos;d Love to{" "}
                        <span className="relative inline-block bg-gradient-to-r from-[#59349A] via-[#8F51EA] to-[#BE3984] bg-clip-text text-transparent">
                            Hear From You.

                            <motion.span
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.7,
                                }}
                                className="absolute -bottom-2 left-0 h-1 w-full origin-left rounded-full bg-gradient-to-r from-[#D9A94A] to-[#8F51EA]"
                            />
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-[#77718B] sm:text-base"
                    >
                        Questions about an order, selling on PixelMart, or
                        a partnership idea? Drop us a message and a real
                        human will get back to you.
                    </motion.p>

                    {/* Animated small divider */}
                    <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 65, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="mx-auto mt-7 h-1 rounded-full bg-gradient-to-r from-[#59349A] via-[#8F51EA] to-[#D9A94A]"
                    />
                </div>

                <div className="mt-14 grid gap-6 lg:grid-cols-5 lg:gap-8">

                    {/* Contact form */}
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                            duration: 0.8,
                            delay: 0.1,
                        }}
                        whileHover={{
                            boxShadow:
                                "0px 35px 80px -40px rgba(89,52,154,0.35)",
                        }}
                        className="group relative rounded-3xl border border-[#E8CFF0] bg-gradient-to-b from-white to-[#FFFAF8] p-7 shadow-[0_30px_70px_-45px_rgba(64,16,71,0.45)] sm:p-9 lg:col-span-3"
                    >
                        {/* Animated gold corner accents */}
                        <motion.span
                            animate={{
                                opacity: [0.4, 1, 0.4],
                                scale: [1, 1.15, 1],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                            }}
                            aria-hidden="true"
                            className="pointer-events-none absolute -left-2.5 -top-2.5 h-6 w-6 border-l-2 border-t-2 border-[#D9A94A]"
                        />

                        <motion.span
                            animate={{
                                opacity: [1, 0.4, 1],
                                scale: [1.15, 1, 1.15],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                delay: 0.5,
                            }}
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-2.5 -top-2.5 h-6 w-6 border-r-2 border-t-2 border-[#D9A94A]"
                        />

                        <motion.span
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                delay: 1,
                            }}
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-6 w-6 border-b-2 border-l-2 border-[#D9A94A]"
                        />

                        <motion.span
                            animate={{ opacity: [1, 0.4, 1] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                delay: 1.5,
                            }}
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-6 w-6 border-b-2 border-r-2 border-[#D9A94A]"
                        />

                        {/* Subtle moving top highlight */}
                        <motion.div
                            animate={{ x: ["-100%", "300%"] }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "linear",
                                repeatDelay: 2,
                            }}
                            className="pointer-events-none absolute left-0 top-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-[#8F51EA]/60 to-transparent"
                            aria-hidden="true"
                        />

                        <div className="mb-7 flex items-center gap-3">
                            <motion.div
                                animate={{
                                    rotate: [0, -8, 8, 0],
                                    y: [0, -3, 0],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3EAFB] text-[#59349A] shadow-sm"
                            >
                                <MessageSquareText size={23} />
                            </motion.div>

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
                                initial={{
                                    opacity: 0,
                                    scale: 0.85,
                                    y: 25,
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                    y: 0,
                                }}
                                transition={{ duration: 0.5 }}
                                className="rounded-2xl border border-[#E8CFF0] bg-[#FDF5F3] p-8 text-center"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1, rotate: 360 }}
                                    transition={{
                                        duration: 0.7,
                                        type: "spring",
                                    }}
                                    className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600"
                                >
                                    <CheckCircle2 size={32} />
                                </motion.div>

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
                                    <motion.span
                                        aria-hidden="true"
                                        animate={{ x: ["-150%", "250%"] }}
                                        transition={{
                                            duration: 2.5,
                                            repeat: Infinity,
                                            ease: "linear",
                                            repeatDelay: 1,
                                        }}
                                        className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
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

                    {/* Contact information and socials */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        variants={containerVariants}
                        className="space-y-5 lg:col-span-2"
                    >
                        {contactCards.map((card, index) => {
                            const Icon = card.icon;

                            return (
                                <motion.div
                                    key={card.label}
                                    variants={{
                                        hidden: {
                                            opacity: 0,
                                            x: 45,
                                        },
                                        visible: {
                                            opacity: 1,
                                            x: 0,
                                            transition: {
                                                duration: 0.65,
                                                delay: index * 0.12,
                                            },
                                        },
                                    }}
                                    whileHover={{
                                        x: 7,
                                        y: -4,
                                        boxShadow:
                                            "0px 18px 35px rgba(89,52,154,0.10)",
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className="group relative overflow-hidden rounded-3xl border border-[#E8CFF0] bg-white p-6 shadow-sm"
                                >
                                    {/* Animated card accent */}
                                    <motion.div
                                        initial={{ scaleY: 0 }}
                                        whileInView={{ scaleY: 1 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.6,
                                            delay: index * 0.15,
                                        }}
                                        className="absolute bottom-0 left-0 top-0 w-1 origin-bottom rounded-full bg-gradient-to-b from-[#8F51EA] to-[#D9A94A]"
                                    />

                                    <div className="flex items-start gap-4">
                                        <motion.div
                                            whileHover={{
                                                rotate: 12,
                                                scale: 1.12,
                                            }}
                                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3EAFB] text-[#59349A] transition-colors group-hover:bg-[#59349A] group-hover:text-white"
                                        >
                                            <Icon size={20} />
                                        </motion.div>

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
                            variants={{
                                hidden: { opacity: 0, y: 35 },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    transition: { duration: 0.7 },
                                },
                            }}
                            whileHover={{
                                y: -5,
                                boxShadow:
                                    "0px 20px 40px rgba(89,52,154,0.12)",
                            }}
                            className="relative overflow-hidden rounded-3xl border border-[#E8CFF0] bg-gradient-to-b from-white to-[#FFFAF8] p-6 shadow-sm"
                        >
                            {/* Floating decorative sparkle */}
                            <motion.div
                                animate={{
                                    rotate: 360,
                                    scale: [1, 1.2, 1],
                                }}
                                transition={{
                                    rotate: {
                                        duration: 15,
                                        repeat: Infinity,
                                        ease: "linear",
                                    },
                                    scale: {
                                        duration: 3,
                                        repeat: Infinity,
                                    },
                                }}
                                className="absolute right-5 top-5 text-[#D9A94A]/70"
                            >
                                <Sparkles size={23} />
                            </motion.div>

                            <h3 className="flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-[#401047]">
                                Follow PixelMart

                                <motion.span
                                    initial={{ width: 0 }}
                                    whileInView={{ width: 32 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.6,
                                        delay: 0.2,
                                    }}
                                    className="h-1 rounded-full bg-[#D9A94A]"
                                />
                            </h3>

                            <p className="mt-3 text-xs leading-6 text-[#77718B]">
                                Product drops, creator spotlights, and
                                marketplace news — no spam, we promise.
                            </p>

                            <div className="mt-4 flex flex-wrap gap-3">
                                {socials.map((social, index) => (
                                    <motion.a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        initial={{
                                            opacity: 0,
                                            y: 15,
                                        }}
                                        whileInView={{
                                            opacity: 1,
                                            y: 0,
                                        }}
                                        viewport={{ once: true }}
                                        transition={{
                                            delay: index * 0.1,
                                            duration: 0.4,
                                        }}
                                        whileHover={{
                                            y: -7,
                                            scale: 1.12,
                                            rotate: 8,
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

                        {/* Seller CTA */}
                        <motion.div
                            variants={{
                                hidden: {
                                    opacity: 0,
                                    y: 35,
                                    scale: 0.95,
                                },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                    transition: {
                                        duration: 0.7,
                                    },
                                },
                            }}
                            whileHover={{
                                y: -6,
                                boxShadow:
                                    "0px 20px 40px rgba(64,16,71,0.25)",
                            }}
                            className="group relative overflow-hidden rounded-3xl border border-[#59349A]/20 bg-[#401047] p-6 text-center shadow-sm"
                        >
                            {/* Animated CTA glow */}
                            <motion.div
                                animate={{
                                    x: ["-100%", "200%"],
                                }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "linear",
                                    repeatDelay: 1,
                                }}
                                className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                            />

                            <motion.div
                                animate={{
                                    y: [0, -5, 0],
                                    rotate: [0, 5, 0],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="relative mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#D9A94A]"
                            >
                                <Sparkles size={23} />
                            </motion.div>

                            <p className="relative text-sm font-bold text-white">
                                Looking for seller answers?
                            </p>

                            <p className="relative mt-2 text-xs leading-5 text-[#E8CFF0]">
                                Our seller guide covers applications,
                                listings, and payouts.
                            </p>

                            <Link
                                href="/become-a-seller"
                                className="group/link relative mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-[#401047] transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                Become a Seller

                                <motion.span
                                    animate={{ x: [0, 4, 0] }}
                                    transition={{
                                        duration: 1.4,
                                        repeat: Infinity,
                                    }}
                                >
                                    <ArrowRight size={14} />
                                </motion.span>
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
};

export default ContactContent;
