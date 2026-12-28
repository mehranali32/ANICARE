module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/app/animals/[slug]/page.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PetDetailPage,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pets$2f$PetVisual$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pets/PetVisual.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pets$2f$PetCard$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pets/PetCard.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$pets$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/pets.js [app-rsc] (ecmascript)");
;
;
;
;
;
;
function generateStaticParams() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$pets$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAllPets"])().map((pet)=>({
            slug: pet.slug
        }));
}
async function generateMetadata({ params }) {
    const { slug } = await params;
    const pet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$pets$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPetBySlug"])(slug);
    if (!pet) return {};
    return {
        title: `${pet.name}: Behavior, Care & Dangers`,
        description: pet.summary,
        alternates: {
            canonical: `/animals/${pet.slug}`
        },
        openGraph: {
            title: `${pet.name} | AniCare`,
            description: pet.summary,
            images: pet.image ? [
                pet.image
            ] : undefined
        }
    };
}
function Section({ title, icon, children, accent = "indigo" }) {
    const accents = {
        indigo: "border-indigo-400/20",
        red: "border-red-400/30 bg-red-500/5",
        amber: "border-amber-400/30 bg-amber-500/5",
        emerald: "border-emerald-400/20"
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: `rounded-2xl border bg-white/[0.03] p-6 sm:p-8 ${accents[accent]}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "flex items-center gap-3 text-xl font-bold text-white sm:text-2xl",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        children: icon
                    }, void 0, false, {
                        fileName: "[project]/src/app/animals/[slug]/page.js",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    title
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/animals/[slug]/page.js",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-5",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/app/animals/[slug]/page.js",
                lineNumber: 43,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/animals/[slug]/page.js",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
function BulletList({ items, dot = "bg-indigo-400" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
        className: "space-y-3",
        children: items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                className: "flex gap-3 text-slate-300",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${dot}`
                    }, void 0, false, {
                        fileName: "[project]/src/app/animals/[slug]/page.js",
                        lineNumber: 53,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "leading-7",
                        children: item
                    }, void 0, false, {
                        fileName: "[project]/src/app/animals/[slug]/page.js",
                        lineNumber: 54,
                        columnNumber: 11
                    }, this)
                ]
            }, item, true, {
                fileName: "[project]/src/app/animals/[slug]/page.js",
                lineNumber: 52,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/app/animals/[slug]/page.js",
        lineNumber: 50,
        columnNumber: 5
    }, this);
}
async function PetDetailPage({ params }) {
    const { slug } = await params;
    const pet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$pets$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPetBySlug"])(slug);
    if (!pet) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const related = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$pets$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRelatedPets"])(pet).map(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$pets$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toSummary"]);
    const quickFacts = [
        [
            "Lifespan",
            pet.facts.lifespan
        ],
        [
            "Size",
            pet.facts.size
        ],
        [
            "Activity",
            pet.facts.activity
        ],
        [
            "Care level",
            pet.facts.difficulty
        ],
        [
            "Temperament",
            pet.facts.temperament
        ],
        [
            "Diet",
            pet.facts.diet
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "min-h-screen bg-slate-950 pb-24 pt-24 text-white",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-6xl px-5 sm:px-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    "aria-label": "Breadcrumb",
                    className: "text-sm text-slate-500",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: "/animals",
                            className: "transition hover:text-indigo-400",
                            children: "← All animals"
                        }, void 0, false, {
                            fileName: "[project]/src/app/animals/[slug]/page.js",
                            lineNumber: 82,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "mx-2",
                            children: "/"
                        }, void 0, false, {
                            fileName: "[project]/src/app/animals/[slug]/page.js",
                            lineNumber: 85,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-slate-300",
                            children: pet.name
                        }, void 0, false, {
                            fileName: "[project]/src/app/animals/[slug]/page.js",
                            lineNumber: 86,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/animals/[slug]/page.js",
                    lineNumber: 81,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                    className: "mt-6 grid items-center gap-10 lg:grid-cols-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative h-72 overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-indigo-500/10 sm:h-96",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pets$2f$PetVisual$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PetVisual"], {
                                pet: pet,
                                sizes: "(max-width: 1024px) 100vw, 50vw",
                                priority: true
                            }, void 0, false, {
                                fileName: "[project]/src/app/animals/[slug]/page.js",
                                lineNumber: 92,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/animals/[slug]/page.js",
                            lineNumber: 91,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300",
                                            children: pet.category
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/animals/[slug]/page.js",
                                            lineNumber: 97,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300",
                                            children: pet.tag
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/animals/[slug]/page.js",
                                            lineNumber: 100,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/animals/[slug]/page.js",
                                    lineNumber: 96,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "bg-linear-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent",
                                        children: pet.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/animals/[slug]/page.js",
                                        lineNumber: 105,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/animals/[slug]/page.js",
                                    lineNumber: 104,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-4 text-lg leading-8 text-slate-400",
                                    children: pet.summary
                                }, void 0, false, {
                                    fileName: "[project]/src/app/animals/[slug]/page.js",
                                    lineNumber: 109,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/animals/[slug]/page.js",
                            lineNumber: 95,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/animals/[slug]/page.js",
                    lineNumber: 90,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                    className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
                    children: quickFacts.map(([label, value])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-2xl border border-white/10 bg-white/5 p-5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                    className: "text-xs font-semibold uppercase tracking-widest text-indigo-300",
                                    children: label
                                }, void 0, false, {
                                    fileName: "[project]/src/app/animals/[slug]/page.js",
                                    lineNumber: 117,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                    className: "mt-2 text-slate-200",
                                    children: value
                                }, void 0, false, {
                                    fileName: "[project]/src/app/animals/[slug]/page.js",
                                    lineNumber: 118,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, label, true, {
                            fileName: "[project]/src/app/animals/[slug]/page.js",
                            lineNumber: 116,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/app/animals/[slug]/page.js",
                    lineNumber: 114,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-10 grid gap-6 lg:grid-cols-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                            title: "Hobbies & favourite activities",
                            icon: "🎾",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(BulletList, {
                                items: pet.hobbies
                            }, void 0, false, {
                                fileName: "[project]/src/app/animals/[slug]/page.js",
                                lineNumber: 126,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/animals/[slug]/page.js",
                            lineNumber: 125,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                            title: "Daily care tips",
                            icon: "💚",
                            accent: "emerald",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(BulletList, {
                                items: pet.care,
                                dot: "bg-emerald-400"
                            }, void 0, false, {
                                fileName: "[project]/src/app/animals/[slug]/page.js",
                                lineNumber: 130,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/animals/[slug]/page.js",
                            lineNumber: 129,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                            title: "Dangers & health risks",
                            icon: "⚠️",
                            accent: "red",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(BulletList, {
                                items: pet.dangers,
                                dot: "bg-red-400"
                            }, void 0, false, {
                                fileName: "[project]/src/app/animals/[slug]/page.js",
                                lineNumber: 134,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/animals/[slug]/page.js",
                            lineNumber: 133,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                            title: "Foods & things to avoid",
                            icon: "🚫",
                            accent: "amber",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "flex flex-wrap gap-2",
                                children: pet.toxicFoods.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "rounded-lg border border-amber-400/20 bg-amber-500/10 px-3 py-1.5 text-sm text-amber-100",
                                        children: item
                                    }, item, false, {
                                        fileName: "[project]/src/app/animals/[slug]/page.js",
                                        lineNumber: 140,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/animals/[slug]/page.js",
                                lineNumber: 138,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/animals/[slug]/page.js",
                            lineNumber: 137,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/animals/[slug]/page.js",
                    lineNumber: 124,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                        title: "Understanding emotions & body language",
                        icon: "💬",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid gap-4 sm:grid-cols-2",
                            children: pet.moods.map(([signal, meaning])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "rounded-xl border border-white/10 bg-white/5 p-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "font-semibold text-indigo-300",
                                            children: signal
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/animals/[slug]/page.js",
                                            lineNumber: 157,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-1 text-sm leading-6 text-slate-400",
                                            children: meaning
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/animals/[slug]/page.js",
                                            lineNumber: 158,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, signal, true, {
                                    fileName: "[project]/src/app/animals/[slug]/page.js",
                                    lineNumber: 156,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/animals/[slug]/page.js",
                            lineNumber: 154,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/animals/[slug]/page.js",
                        lineNumber: 153,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/animals/[slug]/page.js",
                    lineNumber: 152,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-6 rounded-2xl border border-indigo-400/10 bg-linear-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 p-6 text-center sm:p-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm font-semibold uppercase tracking-widest text-purple-300",
                            children: "Did you know?"
                        }, void 0, false, {
                            fileName: "[project]/src/app/animals/[slug]/page.js",
                            lineNumber: 167,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mx-auto mt-3 max-w-2xl text-lg leading-8 text-slate-200",
                            children: pet.funFact
                        }, void 0, false, {
                            fileName: "[project]/src/app/animals/[slug]/page.js",
                            lineNumber: 168,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/animals/[slug]/page.js",
                    lineNumber: 166,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-slate-500",
                    children: "This page is general educational information and is not veterinary advice. If your animal seems unwell or you suspect poisoning, contact a qualified veterinarian immediately."
                }, void 0, false, {
                    fileName: "[project]/src/app/animals/[slug]/page.js",
                    lineNumber: 172,
                    columnNumber: 9
                }, this),
                related.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "mt-16",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-2xl font-bold",
                            children: [
                                "More in ",
                                pet.category
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/animals/[slug]/page.js",
                            lineNumber: 180,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
                            children: related.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pets$2f$PetCard$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PetCard"], {
                                    pet: p
                                }, p.slug, false, {
                                    fileName: "[project]/src/app/animals/[slug]/page.js",
                                    lineNumber: 183,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/animals/[slug]/page.js",
                            lineNumber: 181,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/animals/[slug]/page.js",
                    lineNumber: 179,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/animals/[slug]/page.js",
            lineNumber: 79,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/animals/[slug]/page.js",
        lineNumber: 78,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/animals/[slug]/page.js [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/animals/[slug]/page.js [app-rsc] (ecmascript)"));
}),
"[project]/src/components/pets/PetCard.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PetCard",
    ()=>PetCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pets$2f$PetVisual$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pets/PetVisual.jsx [app-rsc] (ecmascript)");
;
;
;
function PetCard({ pet }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "group overflow-hidden rounded-2xl border border-white/10 bg-white/4 shadow-xl shadow-black/20 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-indigo-500/40 hover:bg-white/[0.07] hover:shadow-indigo-500/10",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
            href: `/animals/${pet.slug}`,
            className: "block focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative h-56 w-full overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pets$2f$PetVisual$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PetVisual"], {
                            pet: pet,
                            sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw",
                            className: "transition duration-700 group-hover:scale-110"
                        }, void 0, false, {
                            fileName: "[project]/src/components/pets/PetCard.jsx",
                            lineNumber: 10,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent"
                        }, void 0, false, {
                            fileName: "[project]/src/components/pets/PetCard.jsx",
                            lineNumber: 15,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md",
                            children: pet.tag
                        }, void 0, false, {
                            fileName: "[project]/src/components/pets/PetCard.jsx",
                            lineNumber: 16,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pets/PetCard.jsx",
                    lineNumber: 9,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-xl font-bold text-white transition-colors duration-300 group-hover:text-indigo-400",
                                    children: pet.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pets/PetCard.jsx",
                                    lineNumber: 23,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-medium text-slate-400",
                                    children: pet.difficulty
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pets/PetCard.jsx",
                                    lineNumber: 26,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pets/PetCard.jsx",
                            lineNumber: 22,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-2 min-h-18 text-sm leading-6 text-slate-400",
                            children: pet.summary
                        }, void 0, false, {
                            fileName: "[project]/src/components/pets/PetCard.jsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-all duration-300 group-hover:bg-linear-to-r group-hover:from-indigo-500 group-hover:to-purple-600 group-hover:text-white",
                            children: [
                                "Learn More",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: "transition-transform duration-300 group-hover:translate-x-1",
                                    children: "→"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pets/PetCard.jsx",
                                    lineNumber: 35,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pets/PetCard.jsx",
                            lineNumber: 33,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pets/PetCard.jsx",
                    lineNumber: 21,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pets/PetCard.jsx",
            lineNumber: 8,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/pets/PetCard.jsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/pets/PetVisual.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PetVisual",
    ()=>PetVisual
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-rsc] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$pets$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/pets.js [app-rsc] (ecmascript)");
;
;
;
function PetVisual({ pet, sizes, priority = false, className = "" }) {
    if (pet.image) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
            src: pet.image,
            alt: pet.name,
            fill: true,
            sizes: sizes,
            priority: priority,
            className: `object-cover ${className}`
        }, void 0, false, {
            fileName: "[project]/src/components/pets/PetVisual.jsx",
            lineNumber: 11,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "img",
        "aria-label": pet.name,
        className: `absolute inset-0 flex items-center justify-center bg-linear-to-br ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$pets$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["categoryStyles"][pet.category] ?? "from-indigo-600/40 to-purple-600/40"} ${className}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-7xl drop-shadow-lg",
            "aria-hidden": "true",
            children: pet.emoji
        }, void 0, false, {
            fileName: "[project]/src/components/pets/PetVisual.jsx",
            lineNumber: 30,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/pets/PetVisual.jsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/data/pets.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "categories",
    ()=>categories,
    "categoryStyles",
    ()=>categoryStyles,
    "getAllPets",
    ()=>getAllPets,
    "getPetBySlug",
    ()=>getPetBySlug,
    "getRelatedPets",
    ()=>getRelatedPets,
    "pets",
    ()=>pets,
    "queryPets",
    ()=>queryPets,
    "toSummary",
    ()=>toSummary
]);
/**
 * AniCare pet database.
 *
 * Every pet follows the same shape so pages, cards and the API can rely on it.
 * To add a new pet: copy one entry, change the fields, and it automatically
 * appears in /animals, /animals/[slug], /api/pets, and the sitemap.
 *
 * `image` is optional. Without it the card shows the emoji on a gradient.
 * To add your own photo, put it in /public/pets/<slug>.jpg and set
 * image: "/pets/<slug>.jpg".
 *
 * NOTE: this is general educational information, not veterinary advice.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/search.js [app-rsc] (ecmascript)");
;
const unsplash = (id)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=80`;
const categories = [
    "Mammals",
    "Small Pets",
    "Birds",
    "Reptiles",
    "Aquatic",
    "Farm Animals"
];
const categoryStyles = {
    Mammals: "from-indigo-600/50 to-purple-700/50",
    "Small Pets": "from-pink-600/40 to-orange-600/40",
    Birds: "from-sky-600/40 to-emerald-600/40",
    Reptiles: "from-emerald-700/50 to-lime-700/40",
    Aquatic: "from-cyan-700/50 to-blue-700/50",
    "Farm Animals": "from-amber-700/40 to-red-800/40"
};
const pets = [
    {
        slug: "cats",
        name: "Cats",
        emoji: "🐱",
        category: "Mammals",
        tag: "Popular",
        image: unsplash("photo-1767740667991-6f707b1db78f"),
        summary: "Independent, curious companions that communicate mostly through body language.",
        facts: {
            lifespan: "12–18 years (indoor cats can reach 20)",
            size: "3–6 kg",
            diet: "Obligate carnivore: high-protein meat-based food",
            activity: "Medium",
            difficulty: "Beginner",
            temperament: "Independent, playful, territorial"
        },
        hobbies: [
            "Climbing and perching up high",
            "Chasing toys and stalking prey",
            "Scratching posts",
            "Sunbathing and long naps",
            "Watching birds through windows"
        ],
        moods: [
            [
                "Slow blink",
                "Relaxed and trusting. Blink back slowly."
            ],
            [
                "Tail straight up",
                "Happy and friendly greeting."
            ],
            [
                "Flattened ears, puffed tail",
                "Frightened or defensive. Give space."
            ],
            [
                "Kneading with paws",
                "Content and comforted."
            ]
        ],
        dangers: [
            "Urinary blockages, especially in male cats",
            "Obesity and diabetes",
            "Dental disease",
            "Falls from high windows and balconies"
        ],
        toxicFoods: [
            "Lilies (any part, even pollen)",
            "Onions and garlic",
            "Chocolate and caffeine",
            "Grapes and raisins",
            "Xylitol sweetener",
            "Alcohol"
        ],
        care: [
            "Provide fresh water and a clean litter box (one per cat, plus one)",
            "Annual vet checkups and vaccinations",
            "Daily play to prevent boredom",
            "Keep indoors or supervised outdoors"
        ],
        funFact: "A cat's purr vibrates at 25–150 Hz, a range linked to tissue and bone healing."
    },
    {
        slug: "dogs",
        name: "Dogs",
        emoji: "🐶",
        category: "Mammals",
        tag: "Friendly",
        image: unsplash("photo-1768084368558-0c4f68278309"),
        summary: "Loyal, social animals that read human emotions and thrive on routine and exercise.",
        facts: {
            lifespan: "10–14 years (varies by breed)",
            size: "2–70+ kg depending on breed",
            diet: "Omnivore: balanced complete dog food",
            activity: "High",
            difficulty: "Intermediate",
            temperament: "Loyal, social, eager to please"
        },
        hobbies: [
            "Fetch and tug games",
            "Long walks and sniffing",
            "Learning tricks and training",
            "Swimming (breed dependent)",
            "Cuddling with their people"
        ],
        moods: [
            [
                "Wagging tail, relaxed body",
                "Happy and comfortable."
            ],
            [
                "Play bow (front down, rear up)",
                "Invitation to play."
            ],
            [
                "Tucked tail, lip licking, yawning",
                "Stress or anxiety."
            ],
            [
                "Stiff body, raised hackles, staring",
                "Warning. Back away calmly."
            ]
        ],
        dangers: [
            "Heatstroke (never leave in a parked car)",
            "Bloat in deep-chested breeds",
            "Hip dysplasia in larger breeds",
            "Ticks, fleas and heartworm"
        ],
        toxicFoods: [
            "Chocolate",
            "Grapes and raisins",
            "Xylitol (in some gum and peanut butter)",
            "Onions and garlic",
            "Macadamia nuts",
            "Cooked bones"
        ],
        care: [
            "Daily exercise suited to the breed",
            "Early socialisation and positive-reinforcement training",
            "Regular vaccines, parasite prevention and dental care",
            "Microchip and ID tag"
        ],
        funFact: "A dog's sense of smell is estimated to be 10,000–100,000 times more sensitive than ours."
    },
    {
        slug: "birds",
        name: "Birds",
        emoji: "🐦",
        category: "Birds",
        tag: "Explore",
        image: unsplash("photo-1744734950218-a08e8f397229"),
        summary: "Small pet birds such as finches and canaries: lively, vocal and sensitive to their environment.",
        facts: {
            lifespan: "5–15 years (species dependent)",
            size: "10–20 cm",
            diet: "Seed and pellet mix with fresh greens and fruit",
            activity: "High",
            difficulty: "Intermediate",
            temperament: "Active, vocal, easily stressed"
        },
        hobbies: [
            "Singing and calling",
            "Flying inside a roomy cage or aviary",
            "Bathing in shallow water",
            "Foraging for seeds",
            "Perching on varied branches"
        ],
        moods: [
            [
                "Fluffed feathers while sleeping",
                "Keeping warm and resting."
            ],
            [
                "Singing loudly",
                "Healthy, happy, or claiming territory."
            ],
            [
                "Tail bobbing with each breath",
                "Possible illness. See an avian vet."
            ],
            [
                "Panicked flapping at cage bars",
                "Fear or stress."
            ]
        ],
        dangers: [
            "Respiratory infections from drafts or poor air quality",
            "Non-stick (PTFE) cookware fumes, which can be fatal",
            "Window collisions",
            "Hiding illness until it is advanced"
        ],
        toxicFoods: [
            "Avocado",
            "Chocolate",
            "Caffeine",
            "Alcohol",
            "Onions and garlic",
            "Salty foods"
        ],
        care: [
            "Spacious cage with room to fly horizontally",
            "Keep away from kitchens and aerosol sprays",
            "Fresh water daily and regular cage cleaning",
            "Cover the cage at night for 10–12 hours of sleep"
        ],
        funFact: "Many small birds can sing complex songs they learn from adults, much like humans learn language."
    },
    {
        slug: "rabbits",
        name: "Rabbits",
        emoji: "🐰",
        category: "Small Pets",
        tag: "Cute",
        image: unsplash("photo-1691214763645-89e559a529b3"),
        summary: "Gentle, social prey animals that need space, hay and daily interaction.",
        facts: {
            lifespan: "8–12 years",
            size: "1–6 kg",
            diet: "Unlimited hay, leafy greens, small amount of pellets",
            activity: "Medium",
            difficulty: "Intermediate",
            temperament: "Gentle, shy, social"
        },
        hobbies: [
            "Binkying (joyful jumping)",
            "Digging and tunnelling",
            "Chewing safe wood and cardboard",
            "Exploring with a bunny-proofed run",
            "Grooming a bonded friend"
        ],
        moods: [
            [
                "Binky (jump and twist)",
                "Pure joy."
            ],
            [
                "Flopping on their side",
                "Very relaxed and safe."
            ],
            [
                "Thumping a hind foot",
                "Alarm or annoyance."
            ],
            [
                "Teeth grinding loudly",
                "Pain. Contact a vet."
            ]
        ],
        dangers: [
            "GI stasis (gut slows or stops). It is an emergency",
            "Overgrown teeth",
            "Heat stress above about 25 °C",
            "Spine injury if lifted or restrained wrongly"
        ],
        toxicFoods: [
            "Chocolate",
            "Onions and garlic",
            "Avocado",
            "Iceberg lettuce",
            "Sugary treats",
            "Rhubarb"
        ],
        care: [
            "Hay should make up most of the diet",
            "Keep in pairs or bonded groups",
            "Neuter or spay for health and behaviour",
            "Use a vet experienced with rabbits"
        ],
        funFact: "A rabbit's teeth never stop growing, which is why constant chewing on hay is essential."
    },
    {
        slug: "hamsters",
        name: "Hamsters",
        emoji: "🐹",
        category: "Small Pets",
        tag: "Tiny",
        image: unsplash("photo-1425082661705-1834bfd09dca"),
        summary: "Small, nocturnal rodents with big personalities and huge running needs.",
        facts: {
            lifespan: "2–3 years",
            size: "6–18 cm (Syrian is the largest)",
            diet: "Hamster pellet or seed mix with occasional vegetables",
            activity: "High (at night)",
            difficulty: "Beginner",
            temperament: "Solitary, curious, can be skittish"
        },
        hobbies: [
            "Running on a solid-surface wheel",
            "Burrowing in deep bedding",
            "Hoarding food in cheek pouches",
            "Exploring tunnels",
            "Dust or sand bathing"
        ],
        moods: [
            [
                "Stuffed cheeks",
                "Gathering food to hoard."
            ],
            [
                "Standing up and sniffing",
                "Curious and alert."
            ],
            [
                "Chattering teeth, hissing",
                "Annoyed or scared."
            ],
            [
                "Rolling on their back, squeaking",
                "Defensive. Leave them alone."
            ]
        ],
        dangers: [
            "Wet tail (serious diarrhoeal illness)",
            "Cheek pouch impaction from sticky food",
            "Overheating and escapes",
            "Injuries from small wire wheels or falls"
        ],
        toxicFoods: [
            "Chocolate",
            "Onions and garlic",
            "Citrus fruit",
            "Sticky or sugary foods",
            "Raw potato"
        ],
        care: [
            "Large cage, ideally 100 cm or more, with deep bedding",
            "Keep Syrian hamsters alone",
            "Handle gently, preferably in the evening",
            "Wheel with a solid running surface"
        ],
        funFact: "A hamster can run several kilometres in one night on its wheel."
    },
    {
        slug: "turtles",
        name: "Turtles",
        emoji: "🐢",
        category: "Reptiles",
        tag: "Calm",
        image: unsplash("photo-1668993022279-64982313a6bb"),
        summary: "Long-lived reptiles that need a proper tank, UVB light and warm basking spot.",
        facts: {
            lifespan: "20–40+ years",
            size: "10–30 cm",
            diet: "Omnivore: pellets, leafy greens, occasional protein",
            activity: "Low–Medium",
            difficulty: "Advanced",
            temperament: "Shy, wary, routine-driven"
        },
        hobbies: [
            "Basking under a heat lamp",
            "Swimming and diving",
            "Foraging for food",
            "Exploring rocks and plants",
            "Sleeping in water"
        ],
        moods: [
            [
                "Head and limbs pulled in",
                "Feeling threatened or resting."
            ],
            [
                "Stretched-out basking",
                "Warm and comfortable."
            ],
            [
                "Fast swimming at the glass",
                "Stress or looking for food."
            ],
            [
                "Closed eyes, swollen eyelids",
                "Possible vitamin A deficiency or infection."
            ]
        ],
        dangers: [
            "Shell rot and metabolic bone disease (no UVB or calcium)",
            "Salmonella risk. Always wash hands",
            "Cold or dirty water",
            "Outgrowing a small tank"
        ],
        toxicFoods: [
            "Processed human food",
            "Dairy",
            "Avocado",
            "Iceberg lettuce (low nutrition)",
            "Excess fatty meat"
        ],
        care: [
            "Large tank with filter and a dry basking area",
            "UVB lamp replaced every 6–12 months",
            "Water at the right temperature",
            "Plan for a lifelong commitment"
        ],
        funFact: "A turtle's shell is part of its skeleton: it contains about 60 bones fused with its ribs and spine."
    },
    {
        slug: "fish",
        name: "Fish",
        emoji: "🐟",
        category: "Aquatic",
        tag: "Aquatic",
        image: unsplash("photo-1573472420143-0c68f179bdc7"),
        summary: "Peaceful tank dwellers whose health depends almost entirely on water quality.",
        facts: {
            lifespan: "2–10+ years (species dependent)",
            size: "2–30 cm",
            diet: "Species-appropriate flakes, pellets or live/frozen food",
            activity: "Medium",
            difficulty: "Beginner",
            temperament: "Varies from peaceful to territorial"
        },
        hobbies: [
            "Schooling with tank mates",
            "Exploring plants and caves",
            "Foraging at the bottom",
            "Chasing food at feeding time",
            "Resting in quiet corners"
        ],
        moods: [
            [
                "Swimming in the middle, active",
                "Healthy and comfortable."
            ],
            [
                "Gasping at the surface",
                "Low oxygen or poor water."
            ],
            [
                "Clamped fins, hiding",
                "Stress or illness."
            ],
            [
                "Colour fading",
                "Stress, poor water or disease."
            ]
        ],
        dangers: [
            "Ammonia and nitrite spikes in uncycled tanks",
            "Overfeeding and dirty water",
            "Sudden temperature changes",
            "Overcrowding and aggressive tank mates"
        ],
        toxicFoods: [
            "Bread and human snacks",
            "Overfeeding of any food",
            "Tap water without dechlorinator"
        ],
        care: [
            "Cycle the tank before adding fish",
            "Test water weekly and change 20–30%",
            "Check species compatibility before buying",
            "Feed small amounts once or twice a day"
        ],
        funFact: "Goldfish can recognise their owners and can remember things for months."
    },
    {
        slug: "horses",
        name: "Horses",
        emoji: "🐴",
        category: "Farm Animals",
        tag: "Strong",
        image: unsplash("photo-1756835712820-f47e07b3e511"),
        summary: "Powerful, sensitive herd animals that communicate with ears, eyes and posture.",
        facts: {
            lifespan: "25–30 years",
            size: "350–700 kg",
            diet: "Herbivore: pasture and hay, with feed as needed",
            activity: "High",
            difficulty: "Advanced",
            temperament: "Sensitive, social, flight-oriented"
        },
        hobbies: [
            "Grazing for many hours",
            "Galloping and rolling",
            "Grooming a herd mate",
            "Trail rides and groundwork",
            "Socialising with other horses"
        ],
        moods: [
            [
                "Ears forward, soft eyes",
                "Interested and relaxed."
            ],
            [
                "Ears pinned back",
                "Anger or warning."
            ],
            [
                "Lowered head, licking and chewing",
                "Relaxed and processing."
            ],
            [
                "Wide eyes, raised head, snorting",
                "Fear or alertness."
            ]
        ],
        dangers: [
            "Colic (abdominal pain, an emergency)",
            "Laminitis (painful hoof condition)",
            "Hoof and dental problems",
            "Moldy hay and sudden feed changes"
        ],
        toxicFoods: [
            "Red maple leaves",
            "Yew",
            "Ragwort",
            "Chocolate",
            "Avocado",
            "Moldy hay or feed"
        ],
        care: [
            "Constant access to forage and clean water",
            "Regular farrier, dental and vaccine care",
            "Company of other horses",
            "Gradual changes to diet and exercise"
        ],
        funFact: "Horses can sleep both standing up and lying down thanks to a special leg-locking mechanism."
    },
    {
        slug: "guinea-pigs",
        name: "Guinea Pigs",
        emoji: "🐹",
        category: "Small Pets",
        tag: "Social",
        image: unsplash("photo-1548767797-d8c844163c4c"),
        summary: "Chatty, gentle rodents that live best in pairs and need daily vitamin C.",
        facts: {
            lifespan: "5–8 years",
            size: "20–25 cm",
            diet: "Hay, guinea pig pellets, vitamin C-rich vegetables",
            activity: "Medium",
            difficulty: "Beginner",
            temperament: "Gentle, vocal, social"
        },
        hobbies: [
            "Popcorning (happy jumps)",
            "Hiding in tunnels",
            "Chatting with 'wheeking'",
            "Foraging in hay",
            "Cuddling with a cage mate"
        ],
        moods: [
            [
                "Popcorning",
                "Excited and happy."
            ],
            [
                "Loud wheek",
                "Calling for food or attention."
            ],
            [
                "Teeth chattering",
                "Annoyed. Back off."
            ],
            [
                "Freezing in place",
                "Fear. They are prey animals."
            ]
        ],
        dangers: [
            "Scurvy from lack of vitamin C",
            "Overgrown teeth and nails",
            "Respiratory infections",
            "Heat stress and dirty bedding"
        ],
        toxicFoods: [
            "Onions and garlic",
            "Chocolate",
            "Avocado",
            "Rhubarb",
            "Iceberg lettuce",
            "Sugary treats"
        ],
        care: [
            "Keep at least two together",
            "Offer a daily portion of vitamin C-rich veg (e.g. bell pepper)",
            "Large cage with hiding places",
            "Trim nails regularly"
        ],
        funFact: "Guinea pigs cannot make their own vitamin C, just like humans."
    },
    {
        slug: "ferrets",
        name: "Ferrets",
        emoji: "🦦",
        category: "Mammals",
        tag: "Playful",
        image: unsplash("photo-1780124752704-b237abf3721e"),
        summary: "Energetic, mischievous carnivores that sleep up to 18 hours a day and play hard.",
        facts: {
            lifespan: "5–9 years",
            size: "35–50 cm",
            diet: "Obligate carnivore: high-protein, high-fat ferret food",
            activity: "High",
            difficulty: "Advanced",
            temperament: "Playful, curious, mischievous"
        },
        hobbies: [
            "Tunnel running",
            "Digging and burrowing in boxes of rice or bedding",
            "Stealing and hiding small items",
            "Wrestling with friends",
            "Long naps in hammocks"
        ],
        moods: [
            [
                "Dooking (chuckling sound)",
                "Happy and excited."
            ],
            [
                "Weasel war dance",
                "Pure playful joy."
            ],
            [
                "Hissing, bottle-brush tail",
                "Scared or angry."
            ],
            [
                "Yawning on waking",
                "Normal. They sleep deeply."
            ]
        ],
        dangers: [
            "Intestinal blockage from chewed rubber or foam",
            "Adrenal disease and insulinoma",
            "Heat stroke above about 28 °C",
            "Escape through tiny gaps"
        ],
        toxicFoods: [
            "Sugar and sweets",
            "Fruit and vegetables (poorly digested)",
            "Dairy",
            "Chocolate",
            "Caffeine"
        ],
        care: [
            "Ferret-proof the home",
            "Play time outside the cage daily",
            "Regular vet checks and vaccines",
            "Check local laws. Ferrets are restricted in some places"
        ],
        funFact: "A group of ferrets is called a 'business'."
    },
    {
        slug: "parrots",
        name: "Parrots",
        emoji: "🦜",
        category: "Birds",
        tag: "Smart",
        image: unsplash("photo-1547062563-1efa55b74d4d"),
        summary: "Highly intelligent, long-lived birds that need mental stimulation and company.",
        facts: {
            lifespan: "20–60+ years (species dependent)",
            size: "25–100 cm",
            diet: "Pellets, vegetables, fruit, some seeds and nuts",
            activity: "High",
            difficulty: "Advanced",
            temperament: "Intelligent, social, loud"
        },
        hobbies: [
            "Mimicking sounds and words",
            "Chewing toys and wood",
            "Solving foraging puzzles",
            "Flying and climbing",
            "Preening with their owner"
        ],
        moods: [
            [
                "Eyes pinning (pupils flicking)",
                "Excited or strongly interested."
            ],
            [
                "Fluffed feathers, beak grinding",
                "Relaxed and sleepy."
            ],
            [
                "Plucking own feathers",
                "Stress, boredom or illness."
            ],
            [
                "Lunging with open beak",
                "Warning. Give space."
            ]
        ],
        dangers: [
            "Non-stick (PTFE) fumes, which are rapidly fatal",
            "Feather plucking from boredom",
            "Psittacosis and other infections",
            "Ceiling fans, open windows and hot stoves"
        ],
        toxicFoods: [
            "Avocado",
            "Chocolate",
            "Caffeine",
            "Alcohol",
            "Onions and garlic",
            "Apple seeds and fruit pits"
        ],
        care: [
            "Hours of daily interaction",
            "Rotating toys and foraging games",
            "Large cage with time out of it",
            "Avocado-free, PTFE-free kitchen"
        ],
        funFact: "Some parrots can learn hundreds of words and use them in context."
    },
    {
        slug: "budgies",
        name: "Budgies",
        emoji: "🦜",
        category: "Birds",
        tag: "Beginner Friendly",
        image: unsplash("photo-1696256369476-59e07ddbe76c"),
        summary: "Small, cheerful parakeets that bond with people and thrive in pairs.",
        facts: {
            lifespan: "5–10 years",
            size: "18 cm",
            diet: "Pellets or seed mix with fresh vegetables",
            activity: "High",
            difficulty: "Beginner",
            temperament: "Cheerful, social, chatty"
        },
        hobbies: [
            "Chatting and mimicking",
            "Playing with bells and mirrors",
            "Climbing ladders",
            "Bathing in a shallow dish",
            "Chewing millet sprays"
        ],
        moods: [
            [
                "Beak grinding at night",
                "Content and ready to sleep."
            ],
            [
                "Quick head bobbing",
                "Excited or trying to bond."
            ],
            [
                "Fluffed up and sleepy during the day",
                "Possible illness. Watch closely."
            ],
            [
                "Cere colour change",
                "Hormonal changes or health changes."
            ]
        ],
        dangers: [
            "Non-stick cookware fumes",
            "Obesity from all-seed diets",
            "Tumours and respiratory illness",
            "Loneliness if kept alone"
        ],
        toxicFoods: [
            "Avocado",
            "Chocolate",
            "Caffeine",
            "Alcohol",
            "Onions",
            "Salty foods"
        ],
        care: [
            "Keep in pairs or give daily attention",
            "Replace some seed with pellets and veg",
            "Out-of-cage flight time",
            "Annual avian vet checks"
        ],
        funFact: "Wild budgies fly in huge flocks over the Australian outback."
    },
    {
        slug: "chinchillas",
        name: "Chinchillas",
        emoji: "🐭",
        category: "Small Pets",
        tag: "Fluffy",
        image: unsplash("photo-1694807781103-a4722f914a52"),
        summary: "Ultra-soft, nocturnal rodents that love dust baths and cool temperatures.",
        facts: {
            lifespan: "10–15 years",
            size: "25–35 cm",
            diet: "Unlimited hay and chinchilla pellets",
            activity: "High (at night)",
            difficulty: "Advanced",
            temperament: "Skittish, athletic, curious"
        },
        hobbies: [
            "Dust bathing",
            "Jumping between ledges",
            "Chewing wood and pumice",
            "Running on a large wheel",
            "Night-time exploring"
        ],
        moods: [
            [
                "Popcorning",
                "Joyful and playful."
            ],
            [
                "Barking",
                "Fear or warning."
            ],
            [
                "Fur slip (patch of fur drops)",
                "Stress or being grabbed. Handle gently."
            ],
            [
                "Lying stretched out",
                "Overheated. Cool them down."
            ]
        ],
        dangers: [
            "Heatstroke above about 25 °C",
            "Dental disease",
            "Fur chewing from stress",
            "Bloat from wrong foods"
        ],
        toxicFoods: [
            "Fruit and sugary treats",
            "Nuts and seeds in excess",
            "Cabbage and gassy vegetables",
            "Chocolate"
        ],
        care: [
            "Cool, quiet, dry room",
            "Dust bath 2–3 times a week. Never water baths",
            "Large multi-level cage",
            "Use an exotic-experienced vet"
        ],
        funFact: "Chinchillas have up to 80 hairs growing from a single follicle, so dense that parasites struggle to live in it."
    },
    {
        slug: "hedgehogs",
        name: "Hedgehogs",
        emoji: "🦔",
        category: "Mammals",
        tag: "Spiky",
        image: unsplash("photo-1624614753995-0fba9be86c62"),
        summary: "Solitary, nocturnal insectivores that curl into a ball when frightened.",
        facts: {
            lifespan: "4–6 years",
            size: "15–25 cm",
            diet: "Insectivore: high-protein, low-fat cat food or hedgehog food, plus insects",
            activity: "High (at night)",
            difficulty: "Advanced",
            temperament: "Solitary, shy, nocturnal"
        },
        hobbies: [
            "Running on a wheel at night",
            "Burrowing in fleece",
            "Hunting mealworms",
            "Anointing (foaming saliva on spines)",
            "Exploring on a quiet floor"
        ],
        moods: [
            [
                "Balled up",
                "Scared. Wait quietly."
            ],
            [
                "Hissing and popping spines",
                "Annoyed or defensive."
            ],
            [
                "Anointing",
                "Curious about a new smell."
            ],
            [
                "Relaxed, flat spines",
                "Calm and comfortable."
            ]
        ],
        dangers: [
            "Wobbly hedgehog syndrome (a genetic condition)",
            "Obesity",
            "Mites and skin problems",
            "Hibernation attempts if too cold"
        ],
        toxicFoods: [
            "Dairy",
            "Grapes and raisins",
            "Avocado",
            "Chocolate",
            "Onions",
            "Nuts (choking risk)"
        ],
        care: [
            "Keep warm at 22–26 °C",
            "Solitary housing",
            "Large solid-floor wheel",
            "Check local laws. Hedgehogs are restricted in some places"
        ],
        funFact: "An adult hedgehog has around 5,000–7,000 spines, each a modified hair."
    },
    {
        slug: "rats",
        name: "Rats",
        emoji: "🐀",
        category: "Small Pets",
        tag: "Clever",
        image: unsplash("photo-1644916149493-7f9143a15b08"),
        summary: "Intelligent, affectionate rodents that bond closely and can learn tricks.",
        facts: {
            lifespan: "2–3 years",
            size: "20–25 cm",
            diet: "Lab blocks plus fresh vegetables and small protein treats",
            activity: "High",
            difficulty: "Beginner",
            temperament: "Affectionate, intelligent, social"
        },
        hobbies: [
            "Learning tricks",
            "Climbing and hammocks",
            "Digging in boxes",
            "Wrestling with cage mates",
            "Riding on shoulders"
        ],
        moods: [
            [
                "Bruxing (soft teeth grinding)",
                "Happy, like a cat's purr."
            ],
            [
                "Boggling (eyes bulge)",
                "Very content."
            ],
            [
                "Puffed up fur, sideways stance",
                "Annoyed or defensive."
            ],
            [
                "Squeaking",
                "Distress or protest."
            ]
        ],
        dangers: [
            "Respiratory infections",
            "Mammary tumours (common in females)",
            "Heat stress",
            "Loneliness if kept alone"
        ],
        toxicFoods: [
            "Raw dried beans",
            "Chocolate in large amounts",
            "Citrus (especially in males)",
            "Mouldy food",
            "Caffeine"
        ],
        care: [
            "Keep in same-sex groups of two or more",
            "Tall, multi-level cage",
            "Daily time out of the cage",
            "Early vet care for lumps or breathing issues"
        ],
        funFact: "Rats are known to laugh at high frequency when tickled."
    },
    {
        slug: "gerbils",
        name: "Gerbils",
        emoji: "🐹",
        category: "Small Pets",
        tag: "Active",
        image: unsplash("photo-1762115815924-b6d5f3ae05a1"),
        summary: "Social, desert-born burrowers that need deep bedding to dig in.",
        facts: {
            lifespan: "3–4 years",
            size: "10–12 cm plus tail",
            diet: "Gerbil seed mix and pellets, with occasional vegetables",
            activity: "High",
            difficulty: "Beginner",
            temperament: "Curious, social, quick"
        },
        hobbies: [
            "Tunnelling in deep bedding",
            "Shredding paper",
            "Thumping with hind feet",
            "Sand bathing",
            "Gnawing cardboard"
        ],
        moods: [
            [
                "Foot thumping",
                "Alarm or excitement."
            ],
            [
                "Sand bathing",
                "Normal grooming and comfort."
            ],
            [
                "Wall digging at the glass",
                "Needs more bedding to burrow."
            ],
            [
                "Seizures when startled",
                "Some gerbils are prone. Ask a vet."
            ]
        ],
        dangers: [
            "Tail injuries (never grab by the tail)",
            "Tank temperature extremes",
            "Overgrown teeth",
            "Fighting if bonded pairs are separated"
        ],
        toxicFoods: [
            "Chocolate",
            "Citrus",
            "Excess sunflower seeds",
            "Onions and garlic",
            "Sugary treats"
        ],
        care: [
            "Glass tank with 20 cm or more of bedding",
            "Keep in same-sex pairs",
            "Sand bath weekly",
            "Scoop gently from below"
        ],
        funFact: "Gerbils drink very little because they evolved to get most of their water from food."
    },
    {
        slug: "bearded-dragons",
        name: "Bearded Dragons",
        emoji: "🦎",
        category: "Reptiles",
        tag: "Chill",
        image: unsplash("photo-1530525393181-2483a388767e"),
        summary: "Docile Australian lizards that enjoy handling, with strict heat and UVB needs.",
        facts: {
            lifespan: "8–12 years",
            size: "40–60 cm",
            diet: "Omnivore: insects and leafy greens",
            activity: "Medium",
            difficulty: "Intermediate",
            temperament: "Docile, curious, calm"
        },
        hobbies: [
            "Basking under heat lamps",
            "Hunting insects",
            "Climbing branches",
            "Riding on shoulders",
            "Taking warm baths"
        ],
        moods: [
            [
                "Black beard",
                "Stressed, angry, or showing off."
            ],
            [
                "Arm waving",
                "Submission. 'I am no threat.'"
            ],
            [
                "Head bobbing",
                "Dominance display."
            ],
            [
                "Mouth open while basking",
                "Normal cooling (gaping)."
            ]
        ],
        dangers: [
            "Metabolic bone disease from no UVB or calcium",
            "Impaction from loose substrate in babies",
            "Parasites",
            "Salmonella risk"
        ],
        toxicFoods: [
            "Fireflies (toxic)",
            "Avocado",
            "Rhubarb",
            "Wild-caught insects",
            "Spinach in large amounts"
        ],
        care: [
            "Hot basking spot of 38–42 °C and UVB light",
            "Dust insects with calcium",
            "Large tank, 120 cm or more",
            "Wash hands after handling"
        ],
        funFact: "Bearded dragons have a 'third eye' on top of their head that senses light and shadow."
    },
    {
        slug: "leopard-geckos",
        name: "Leopard Geckos",
        emoji: "🦎",
        category: "Reptiles",
        tag: "Beginner Friendly",
        image: unsplash("photo-1633767319476-d43c16b828c4"),
        summary: "Hardy, ground-dwelling lizards with a famously gentle nature.",
        facts: {
            lifespan: "15–20 years",
            size: "20–25 cm",
            diet: "Insectivore: crickets, mealworms, dubia roaches",
            activity: "Low–Medium (at night)",
            difficulty: "Beginner",
            temperament: "Gentle, calm, nocturnal"
        },
        hobbies: [
            "Hunting insects at night",
            "Hiding in humid caves",
            "Basking on warm surfaces",
            "Climbing low rocks",
            "Shedding in a moist hide"
        ],
        moods: [
            [
                "Tail waving slowly",
                "Hunting or alert."
            ],
            [
                "Fast tail vibration",
                "Excited or stressed."
            ],
            [
                "Squeaking",
                "Annoyed. Put them back."
            ],
            [
                "Tail dropping",
                "Defence. It will not fully regrow the same."
            ]
        ],
        dangers: [
            "Stuck shed on toes",
            "Metabolic bone disease",
            "Impaction from loose sand",
            "Tail loss from rough handling"
        ],
        toxicFoods: [
            "Fireflies (toxic)",
            "Wild-caught insects",
            "Fruit and vegetables",
            "Insects larger than the gap between their eyes"
        ],
        care: [
            "Warm side of about 30–32 °C and cooler side",
            "Moist hide for shedding",
            "Calcium dusting for insects",
            "Handle gently and never grab by the tail"
        ],
        funFact: "Leopard geckos have movable eyelids, unlike many other geckos."
    },
    {
        slug: "corn-snakes",
        name: "Corn Snakes",
        emoji: "🐍",
        category: "Reptiles",
        tag: "Calm",
        image: unsplash("photo-1729072986528-6baac79be36e"),
        summary: "Docile, colourful snakes often recommended as a first pet snake.",
        facts: {
            lifespan: "15–20 years",
            size: "1–1.5 m",
            diet: "Carnivore: appropriately sized frozen/thawed mice or rats",
            activity: "Low–Medium",
            difficulty: "Intermediate",
            temperament: "Docile, shy, escape artist"
        },
        hobbies: [
            "Climbing branches",
            "Hiding in tight spaces",
            "Soaking in water",
            "Exploring at dusk",
            "Basking on a warm spot"
        ],
        moods: [
            [
                "Tongue flicking",
                "Normal. Smelling the air."
            ],
            [
                "S-shaped neck, tail rattling",
                "Defensive warning."
            ],
            [
                "Opaque blue eyes",
                "About to shed."
            ],
            [
                "Refusing food regularly",
                "Stress, temperature issue or illness."
            ]
        ],
        dangers: [
            "Escaping through small gaps",
            "Mites and respiratory infections",
            "Regurgitation if handled too soon after feeding",
            "Salmonella risk"
        ],
        toxicFoods: [
            "Live prey (injury risk)",
            "Prey larger than the widest part of the snake",
            "Eggs"
        ],
        care: [
            "Secure, locking enclosure",
            "Wait 48 hours after feeding before handling",
            "Heat gradient with a hot spot",
            "Wash hands after handling"
        ],
        funFact: "Corn snakes are non-venomous constrictors and are named for their frequent presence near corn stores that attract rodents."
    },
    {
        slug: "axolotls",
        name: "Axolotls",
        emoji: "🦎",
        category: "Aquatic",
        tag: "Unique",
        image: unsplash("photo-1763755876890-a3acebd28ed5"),
        summary: "Fully aquatic salamanders famous for their feathery gills and smiling faces.",
        facts: {
            lifespan: "10–15 years",
            size: "20–30 cm",
            diet: "Carnivore: pellets, earthworms, bloodworms",
            activity: "Low",
            difficulty: "Advanced",
            temperament: "Calm, solitary-leaning"
        },
        hobbies: [
            "Walking along the tank floor",
            "Hiding in caves and plants",
            "Hunting worms",
            "Gulping air at the surface",
            "Resting in a cool tank"
        ],
        moods: [
            [
                "Gills fluffed out",
                "Healthy and comfortable."
            ],
            [
                "Gills curled forward",
                "Stress: poor water or flow."
            ],
            [
                "Floating, curved tail",
                "Possible stress or impaction."
            ],
            [
                "Gill nipping by tank mates",
                "Needs separation."
            ]
        ],
        dangers: [
            "Warm water above about 22–24 °C",
            "Ammonia or chlorine",
            "Gravel impaction",
            "Fungal infections"
        ],
        toxicFoods: [
            "Chlorinated tap water",
            "Copper in water",
            "Large gravel (swallowing risk)",
            "Feeder fish carrying disease"
        ],
        care: [
            "Keep water cool at about 16–18 °C",
            "Use sand or bare bottom, no gravel",
            "Gentle filter flow",
            "Avoid handling. Their skin is delicate. Check local laws"
        ],
        funFact: "Axolotls can regrow limbs, parts of their heart and even parts of their brain."
    },
    {
        slug: "goats",
        name: "Goats",
        emoji: "🐐",
        category: "Farm Animals",
        tag: "Curious",
        image: unsplash("photo-1712064000043-bd74a3ceefc7"),
        summary: "Clever, agile herd animals that love to climb and need a companion.",
        facts: {
            lifespan: "12–15 years",
            size: "20–100+ kg",
            diet: "Herbivore: hay, browse, goat feed and minerals",
            activity: "High",
            difficulty: "Intermediate",
            temperament: "Curious, intelligent, social"
        },
        hobbies: [
            "Climbing rocks and platforms",
            "Browsing on shrubs",
            "Headbutting games",
            "Following their herd",
            "Exploring fences for gaps"
        ],
        moods: [
            [
                "Bleating at feeding time",
                "Hungry or calling the herd."
            ],
            [
                "Tail wagging",
                "Happy and relaxed."
            ],
            [
                "Snorting with raised head",
                "Alarmed."
            ],
            [
                "Isolated and not eating",
                "Possible illness. Call a vet."
            ]
        ],
        dangers: [
            "Bloat from sudden diet change",
            "Internal parasites (e.g. barber pole worm)",
            "Hoof rot",
            "Escaping and being hit on roads"
        ],
        toxicFoods: [
            "Rhododendron and azalea",
            "Wild cherry leaves",
            "Yew",
            "Oleander",
            "Avocado",
            "Moldy feed"
        ],
        care: [
            "Never keep a goat alone",
            "Strong fences and shelter",
            "Regular hoof trimming and worming plan",
            "Mineral supplement made for goats"
        ],
        funFact: "Goats have rectangular pupils that give them a nearly 320° field of view."
    },
    {
        slug: "chickens",
        name: "Chickens",
        emoji: "🐔",
        category: "Farm Animals",
        tag: "Productive",
        image: unsplash("photo-1542764345-52d0ac5c7824"),
        summary: "Social backyard birds with surprising personalities and daily routines.",
        facts: {
            lifespan: "5–10 years",
            size: "1.5–4 kg",
            diet: "Layer feed, grains, greens, grit and calcium",
            activity: "High",
            difficulty: "Intermediate",
            temperament: "Social, pecking-order driven"
        },
        hobbies: [
            "Scratching and foraging",
            "Dust bathing",
            "Roosting at dusk",
            "Pecking at greens",
            "Exploring in the daytime"
        ],
        moods: [
            [
                "Soft clucking while foraging",
                "Content."
            ],
            [
                "Loud squawk after laying",
                "Egg-laying announcement."
            ],
            [
                "Fluffed up and hunched",
                "Cold or ill."
            ],
            [
                "Alarm call and freezing",
                "Predator nearby."
            ]
        ],
        dangers: [
            "Predators such as foxes and hawks",
            "Red mites and lice",
            "Egg binding",
            "Avian flu and other diseases"
        ],
        toxicFoods: [
            "Avocado",
            "Raw dried beans",
            "Chocolate",
            "Large amounts of onion",
            "Moldy food",
            "Very salty foods"
        ],
        care: [
            "Secure coop locked at night",
            "Clean water and grit",
            "Regular mite checks",
            "Follow local rules on flock registration and avian flu"
        ],
        funFact: "Chickens can recognise more than 100 individual faces of people and other chickens."
    },
    {
        slug: "ducks",
        name: "Ducks",
        emoji: "🦆",
        category: "Farm Animals",
        tag: "Waddle",
        image: unsplash("photo-1742128964668-06a27b5912b8"),
        summary: "Cheerful waterfowl that need water to bathe, forage and keep clean.",
        facts: {
            lifespan: "5–12 years",
            size: "1–4 kg",
            diet: "Waterfowl feed, greens, insects. Add niacin where advised",
            activity: "High",
            difficulty: "Intermediate",
            temperament: "Friendly, social, messy"
        },
        hobbies: [
            "Splashing in water",
            "Dabbling for bugs",
            "Waddling in groups",
            "Preening oil on feathers",
            "Foraging in damp grass"
        ],
        moods: [
            [
                "Wagging tail",
                "Happy and content."
            ],
            [
                "Loud quacking",
                "Calling companions or alarm."
            ],
            [
                "Head bobbing",
                "Courtship or social display."
            ],
            [
                "Limping or sitting still",
                "Possible injury. Check feet and legs."
            ]
        ],
        dangers: [
            "Predators at night",
            "Angel wing from sugary or high-protein feed",
            "Niacin deficiency causing weak legs",
            "Dirty water and botulism"
        ],
        toxicFoods: [
            "Bread (poor nutrition)",
            "Avocado",
            "Chocolate",
            "Moldy food",
            "Onions in large amounts"
        ],
        care: [
            "Water deep enough to dunk the head",
            "Secure night housing",
            "No bread-heavy diet",
            "Keep at least two together"
        ],
        funFact: "A duck's quack does echo. That old myth is false."
    },
    {
        slug: "pigs",
        name: "Pigs",
        emoji: "🐖",
        category: "Farm Animals",
        tag: "Intelligent",
        image: unsplash("photo-1638231366661-9e42ed48a93e"),
        summary: "Highly intelligent, social animals. 'Mini' pigs still grow far bigger than expected.",
        facts: {
            lifespan: "12–20 years",
            size: "50–100+ kg (even 'mini' pigs)",
            diet: "Omnivore: pig pellets, vegetables, forage",
            activity: "Medium",
            difficulty: "Advanced",
            temperament: "Intelligent, food-driven, social"
        },
        hobbies: [
            "Rooting in soil",
            "Wallowing in mud",
            "Solving food puzzles",
            "Sunbathing in the shade",
            "Napping in piles"
        ],
        moods: [
            [
                "Soft grunting",
                "Content and relaxed."
            ],
            [
                "Loud squealing",
                "Fear, pain or protest."
            ],
            [
                "Rooting at the floor",
                "Natural foraging behaviour."
            ],
            [
                "Shaking head and snapping",
                "Warning or frustration."
            ]
        ],
        dangers: [
            "Sunburn",
            "Salt poisoning from too much salt or too little water",
            "Obesity and joint problems",
            "Cold or heat stress"
        ],
        toxicFoods: [
            "Excess salt",
            "Moldy food",
            "Chocolate",
            "Sugary processed foods",
            "Uncooked meat scraps"
        ],
        care: [
            "Space to root and wander",
            "Shade, mud and shelter",
            "Check zoning laws before getting one",
            "Enrichment to prevent destructive boredom"
        ],
        funFact: "Pigs can learn their names and have been taught simple video games."
    }
];
function getAllPets() {
    return pets;
}
function getPetBySlug(slug) {
    return pets.find((pet)=>pet.slug === slug) ?? null;
}
function getRelatedPets(pet, limit = 3) {
    return pets.filter((p)=>p.slug !== pet.slug && p.category === pet.category).slice(0, limit);
}
function toSummary(pet) {
    const { slug, name, emoji, category, tag, image, summary, facts } = pet;
    return {
        slug,
        name,
        emoji,
        category,
        tag,
        image: image ?? null,
        summary,
        lifespan: facts.lifespan,
        difficulty: facts.difficulty
    };
}
function queryPets({ q = "", category = "", difficulty = "", page = 1, limit = 12 } = {}) {
    let list = pets;
    if (category) {
        list = list.filter((p)=>p.category.toLowerCase() === category.toLowerCase());
    }
    if (difficulty) {
        list = list.filter((p)=>p.facts.difficulty.toLowerCase() === difficulty.toLowerCase());
    }
    if (q.trim()) {
        list = list.filter((p)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["matchesSearch"])([
                p.name,
                p.category,
                p.summary,
                ...p.hobbies,
                ...p.toxicFoods
            ].join(" "), q));
    }
    const safeLimit = Math.min(Math.max(Number(limit) || 12, 1), 50);
    const safePage = Math.max(Number(page) || 1, 1);
    const total = list.length;
    const start = (safePage - 1) * safeLimit;
    return {
        total,
        page: safePage,
        limit: safeLimit,
        totalPages: Math.max(Math.ceil(total / safeLimit), 1),
        data: list.slice(start, start + safeLimit).map(toSummary)
    };
}
}),
"[project]/src/lib/search.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * True when every word the user typed matches the START of a word in the text.
 * "cat" matches "Cats" but not "communicate" (which only contains it in the middle).
 */ __turbopack_context__.s([
    "matchesSearch",
    ()=>matchesSearch
]);
function matchesSearch(text, query) {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) return true;
    const haystack = text.toLowerCase();
    return words.every((w)=>{
        const escaped = w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp(`(^|[^a-z0-9])${escaped}`).test(haystack);
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1elqqc5lvr4aw._.js.map