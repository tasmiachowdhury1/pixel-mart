"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Image as ImageIcon,
    Package,
    Upload,
    X,
    Loader2,
    CheckCircle2,
    Tag,
    DollarSign,
    FileType,
    Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const categories = [
    "Graphics & Illustrations",
    "UI/UX Design",
    "Web Development",
    "E-books",
    "Fonts & Typography",
    "Templates",
    "Photography",
    "Audio & Music",
    "Video & Animation",
    "3D Assets",
    "Other",
];

const fileTypes = [
    "PDF",
    "ZIP",
    "PSD",
    "AI",
    "FIG",
    "SKETCH",
    "SVG",
    "PNG",
    "JPG",
    "MP4",
    "MP3",
    "OTHER",
];

export default function AddProductPage() {
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [tagInput, setTagInput] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        category: "",
        shortDescription: "",
        description: "",
        thumbnail: "",
        price: "",
        fileType: "",
        fileSize: "",
        tags: [] as string[],
    });

    const handleChange = (
        event: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const addTag = () => {
        const tag = tagInput.trim();

        if (!tag) return;

        if (formData.tags.some((item) => item.toLowerCase() === tag.toLowerCase())) {
            toast.error("This tag has already been added.");
            return;
        }

        if (formData.tags.length >= 10) {
            toast.error("You can add a maximum of 10 tags.");
            return;
        }

        setFormData((previous) => ({
            ...previous,
            tags: [...previous.tags, tag],
        }));

        setTagInput("");
    };

    const removeTag = (tagToRemove: string) => {
        setFormData((previous) => ({
            ...previous,
            tags: previous.tags.filter((tag) => tag !== tagToRemove),
        }));
    };

    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (formData.tags.length === 0) {
            toast.error("Please add at least one product tag.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch(`${API_URL}/api/sellers/my-products`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    ...formData,
                    price: Number(formData.price),
                }),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Failed to create product.");
            }

            toast.success("Product submitted for admin approval!");

            router.push("/dashboard/seller/products");

        } catch (error) {
            console.error("Create product error:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#FDF5F3] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">

                {/* Header */}
                <div className="mb-8">
                    <Link
                        href="/dashboard/seller/products"
                        className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[#77718B] transition hover:text-[#59349A]"
                    >
                        <ArrowLeft size={17} />
                        Back to My Products
                    </Link>

                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <h1 className="text-2xl font-bold text-[#401047] sm:text-3xl">
                                Add New Product
                            </h1>
                            <p className="mt-2 text-sm text-[#77718B]">
                                Share your digital creation with the PixelMart community.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 self-start rounded-xl border border-[#E8CFF0] bg-white px-4 py-2.5 text-sm font-medium text-[#59349A]">
                            <Sparkles size={17} />
                            Seller Studio
                        </div>
                    </div>
                </div>

                {/* Approval Notice */}
                <div className="mb-6 flex gap-3 rounded-2xl border border-[#E8CFF0] bg-white p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1EAF8] text-[#59349A]">
                        <CheckCircle2 size={21} />
                    </div>

                    <div>
                        <h3 className="font-semibold text-[#401047]">
                            Admin Approval Required
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-[#77718B]">
                            Your product will be submitted as pending. It will become visible in the marketplace after an admin approves it.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Basic Information */}
                    <motion.section
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm sm:p-7"
                    >
                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EAF8] text-[#59349A]">
                                <Package size={21} />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold text-[#401047]">
                                    Basic Information
                                </h2>
                                <p className="text-sm text-[#77718B]">
                                    Tell buyers about your product.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                    Product Name *
                                </label>
                                <input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    minLength={3}
                                    maxLength={100}
                                    placeholder="e.g. Modern Brand Identity Design Kit"
                                    className="w-full rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm text-[#401047] outline-none transition placeholder:text-[#A49BAD] focus:border-[#8F51EA] focus:ring-2 focus:ring-[#8F51EA]/15"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                    Category *
                                </label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm text-[#401047] outline-none focus:border-[#8F51EA]"
                                >
                                    <option value="">Select a category</option>
                                    {categories.map((category) => (
                                        <option key={category} value={category}>
                                            {category}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                    Short Description *
                                </label>
                                <input
                                    name="shortDescription"
                                    value={formData.shortDescription}
                                    onChange={handleChange}
                                    required
                                    maxLength={180}
                                    placeholder="A short introduction to your product..."
                                    className="w-full rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm text-[#401047] outline-none placeholder:text-[#A49BAD] focus:border-[#8F51EA]"
                                />
                                <p className="mt-1 text-right text-xs text-[#A49BAD]">
                                    {formData.shortDescription.length}/180
                                </p>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                    Full Description *
                                </label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                    minLength={20}
                                    rows={6}
                                    placeholder="Describe your product, its features, benefits, and what buyers will receive..."
                                    className="w-full resize-y rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm leading-6 text-[#401047] outline-none placeholder:text-[#A49BAD] focus:border-[#8F51EA]"
                                />
                            </div>
                        </div>
                    </motion.section>

                    {/* Product Thumbnail */}
                    <motion.section
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08 }}
                        className="rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm sm:p-7"
                    >
                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EAF8] text-[#59349A]">
                                <ImageIcon size={21} />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold text-[#401047]">
                                    Product Thumbnail
                                </h2>
                                <p className="text-sm text-[#77718B]">
                                    Paste an image URL to display your product.
                                </p>
                            </div>
                        </div>

                        <label className="mb-2 block text-sm font-semibold text-[#401047]">
                            Thumbnail Image URL *
                        </label>

                        <input
                            type="url"
                            name="thumbnail"
                            value={formData.thumbnail}
                            onChange={handleChange}
                            required
                            placeholder="https://example.com/product-image.jpg"
                            className="w-full rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm text-[#401047] outline-none placeholder:text-[#A49BAD] focus:border-[#8F51EA]"
                        />

                        {formData.thumbnail && (
                            <div className="mt-5 overflow-hidden rounded-xl border border-[#E8CFF0] bg-[#FDF5F3] p-3">
                                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#77718B]">
                                    Image Preview
                                </p>

                                <img
                                    src={formData.thumbnail}
                                    alt="Product thumbnail preview"
                                    className="max-h-64 w-full rounded-lg object-contain"
                                    onError={(event) => {
                                        event.currentTarget.style.display = "none";
                                    }}
                                    onLoad={(event) => {
                                        event.currentTarget.style.display = "block";
                                    }}
                                />
                            </div>
                        )}

                        <p className="mt-3 text-xs leading-5 text-[#77718B]">
                            Use a publicly accessible image URL. The image will be displayed in your marketplace listing.
                        </p>
                    </motion.section>

                    {/* Pricing and File Information */}
                    <motion.section
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.16 }}
                        className="rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm sm:p-7"
                    >
                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EAF8] text-[#59349A]">
                                <DollarSign size={21} />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold text-[#401047]">
                                    Pricing & File Information
                                </h2>
                                <p className="text-sm text-[#77718B]">
                                    Set your product price and file details.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                    Price (USD) *
                                </label>
                                <div className="relative">
                                    <DollarSign
                                        size={17}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#77718B]"
                                    />
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        required
                                        min="0"
                                        step="0.01"
                                        placeholder="19.99"
                                        className="w-full rounded-xl border border-[#E8CFF0] bg-white py-3 pl-10 pr-4 text-sm text-[#401047] outline-none focus:border-[#8F51EA]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                    File Type *
                                </label>
                                <select
                                    name="fileType"
                                    value={formData.fileType}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm text-[#401047] outline-none focus:border-[#8F51EA]"
                                >
                                    <option value="">Select file type</option>
                                    {fileTypes.map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#401047]">
                                    File Size *
                                </label>
                                <input
                                    name="fileSize"
                                    value={formData.fileSize}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. 25 MB"
                                    className="w-full rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm text-[#401047] outline-none focus:border-[#8F51EA]"
                                />
                            </div>
                        </div>

                        <div className="mt-5 rounded-xl border border-[#E8CFF0] bg-[#FDF5F3] p-4">
                            <div className="flex gap-3">
                                <FileType
                                    size={20}
                                    className="shrink-0 text-[#59349A]"
                                />
                                <p className="text-xs leading-5 text-[#77718B]">
                                    File type and size describe the downloadable product. Actual file uploading and secure buyer downloads will be implemented separately.
                                </p>
                            </div>
                        </div>
                    </motion.section>

                    {/* Tags */}
                    <motion.section
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.24 }}
                        className="rounded-2xl border border-[#E8CFF0] bg-white p-5 shadow-sm sm:p-7"
                    >
                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EAF8] text-[#59349A]">
                                <Tag size={21} />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold text-[#401047]">
                                    Product Tags
                                </h2>
                                <p className="text-sm text-[#77718B]">
                                    Help buyers discover your product.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <input
                                value={tagInput}
                                onChange={(event) => setTagInput(event.target.value)}
                                onKeyDown={(event) => {
                                    if (event.key === "Enter") {
                                        event.preventDefault();
                                        addTag();
                                    }
                                }}
                                placeholder="e.g. branding, modern, design"
                                className="min-w-0 flex-1 rounded-xl border border-[#E8CFF0] bg-white px-4 py-3 text-sm text-[#401047] outline-none placeholder:text-[#A49BAD] focus:border-[#8F51EA]"
                            />

                            <button
                                type="button"
                                onClick={addTag}
                                className="rounded-xl border border-[#E8CFF0] px-5 py-3 text-sm font-semibold text-[#59349A] transition hover:bg-[#F1EAF8]"
                            >
                                Add Tag
                            </button>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {formData.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="inline-flex items-center gap-2 rounded-lg bg-[#F1EAF8] px-3 py-2 text-sm font-medium text-[#59349A]"
                                >
                                    {tag}
                                    <button
                                        type="button"
                                        onClick={() => removeTag(tag)}
                                        className="transition hover:text-red-600"
                                        aria-label={`Remove ${tag}`}
                                    >
                                        <X size={15} />
                                    </button>
                                </span>
                            ))}

                            {formData.tags.length === 0 && (
                                <p className="text-xs text-[#A49BAD]">
                                    No tags added yet.
                                </p>
                            )}
                        </div>

                        <p className="mt-3 text-xs text-[#77718B]">
                            Add between 1 and 10 tags.
                        </p>
                    </motion.section>

                    {/* Submit */}
                    <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                        <Link
                            href="/dashboard/seller/products"
                            className="rounded-xl border border-[#E8CFF0] bg-white px-6 py-3 text-center text-sm font-semibold text-[#59349A] transition hover:bg-[#F1EAF8]"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#59349A] px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#48277F] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    <Upload size={18} />
                                    Submit for Approval
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}