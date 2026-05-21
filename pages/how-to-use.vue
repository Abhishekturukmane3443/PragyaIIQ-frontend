<template>
<div class="p-6 lg:p-8">
<div class="max-w-4xl mx-auto space-y-8">

<!-- Hero Banner -->
<div class="relative overflow-hidden bg-gradient-to-br from-brand-600 via-violet-600 to-purple-700 rounded-3xl p-8 lg:p-10 shadow-xl">
<div class="absolute inset-0 opacity-10"><div class="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div><div class="absolute bottom-10 right-10 w-80 h-80 bg-purple-300 rounded-full blur-3xl"></div></div>
<div class="relative z-10 flex items-center gap-5 mb-5">
<div class="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/20"><Zap class="w-7 h-7 text-white" /></div>
<div><h1 class="text-2xl lg:text-3xl font-extrabold text-white">How to Use PragyaIQ</h1><p class="text-white/70 text-sm mt-1">Your complete guide to AI-powered data intelligence</p></div>
</div>
<p class="relative z-10 text-white/80 text-sm leading-relaxed max-w-2xl">PragyaIQ lets you ask questions about your consultation database in natural language. The AI generates SQL, queries your data, and returns formatted answers. Save results as snapshots, share questions with your team, and export data anytime.</p>
</div>

<!-- Quick Overview Cards -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-5">
<div class="bg-white dark:bg-slate-900 rounded-2xl border border-blue-200 dark:border-blue-800/50 p-6 shadow-sm hover:shadow-lg transition-all">
<div class="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center mb-4"><Search class="w-5 h-5 text-blue-600 dark:text-blue-400" /></div>
<h3 class="text-sm font-bold text-slate-900 dark:text-white mb-2">Discover + Execute</h3>
<p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Browse all saved questions (yours + shared). Run them with one click. View AI-generated results inline. Save results as permanent snapshots.</p>
</div>
<div class="bg-white dark:bg-slate-900 rounded-2xl border border-purple-200 dark:border-purple-800/50 p-6 shadow-sm hover:shadow-lg transition-all">
<div class="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center mb-4"><PenLine class="w-5 h-5 text-purple-600 dark:text-purple-400" /></div>
<h3 class="text-sm font-bold text-slate-900 dark:text-white mb-2">Create / Edit</h3>
<p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Author new questions in natural language. Set category, period requirements, and sharing. Edit anytime. Full version history tracked.</p>
</div>
<div class="bg-white dark:bg-slate-900 rounded-2xl border border-amber-200 dark:border-amber-800/50 p-6 shadow-sm hover:shadow-lg transition-all">
<div class="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center mb-4"><BarChart3 class="w-5 h-5 text-amber-600 dark:text-amber-400" /></div>
<h3 class="text-sm font-bold text-slate-900 dark:text-white mb-2">Search Results</h3>
<p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Find previously saved result snapshots. Filter by category, date range, keyword, or question ID. Export as CSV or TXT files.</p>
</div>
</div>

<!-- DISCOVER SECTION -->
<div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
<div class="px-8 py-6 bg-gradient-to-r from-blue-50 to-sky-50 dark:from-blue-950/30 dark:to-sky-950/30 border-b border-blue-100 dark:border-blue-900/50">
<div class="flex items-center gap-3"><div class="w-9 h-9 rounded-xl bg-blue-500 flex items-center justify-center"><Search class="w-4 h-4 text-white" /></div><div><h2 class="text-lg font-bold text-slate-900 dark:text-white">Discover + Execute</h2><p class="text-xs text-slate-500 dark:text-slate-400">Browse, run, and save results &#8212; all in one screen</p></div></div>
</div>
<div class="p-8 space-y-5">
<div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"><Filter class="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" /><div><h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">Filters</h4><p class="text-xs text-slate-500 dark:text-slate-400 mt-1"><strong>Question ID:</strong> Search by ref (Q-202605-00012). <strong>Title:</strong> Text search in titles. <strong>Category:</strong> Filter by topic. <strong>Sort:</strong> Last Modified / Created / Name.</p></div></div>
<div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"><Users class="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" /><div><h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">My Questions vs Shared</h4><p class="text-xs text-slate-500 dark:text-slate-400 mt-1"><strong>My Questions:</strong> Questions you created. Full control (run, edit, share, archive, delete). <strong>Shared with me:</strong> Questions others shared. You can run them (own execution) but cannot edit.</p></div></div>
<div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"><Play class="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" /><div><h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">Running a Question</h4><p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Click <strong>Run</strong>. If period required: pick Today/This Week/This Month/This Quarter/Custom dates, then Execute. If no period: runs immediately. AI queries the database and shows result inline (3-10 seconds).</p></div></div>
<div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"><Save class="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" /><div><h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">Saving Results</h4><p class="text-xs text-slate-500 dark:text-slate-400 mt-1">After viewing result: <strong>Save Snapshot</strong> = permanently store this answer (searchable, exportable). <strong>Run Again</strong> = try different period. <strong>Export</strong> = download as CSV/TXT. <strong>History</strong> = see all past runs.</p></div></div>
<div class="p-5 rounded-2xl bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800/50">
<h4 class="text-xs font-bold text-blue-800 dark:text-blue-200 uppercase tracking-wider mb-3 flex items-center gap-2"><Lightbulb class="w-4 h-4" /> Example</h4>
<p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">You have a question "Weekly revenue by category" with Period Required ON. Click Run &#8594; select "This Week" &#8594; AI returns: Love &#8377;1,80,000 | Career &#8377;1,20,000 | Health &#8377;85,000. Click "Save Snapshot", label it "Week 20". Next week, run again with new dates, save as "Week 21". Now you have 2 snapshots to compare in Search Results.</p>
</div>
</div>
</div>


<!-- CREATE/EDIT SECTION -->
<div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
<div class="px-8 py-6 bg-gradient-to-r from-purple-50 to-violet-50 dark:from-purple-950/30 dark:to-violet-950/30 border-b border-purple-100 dark:border-purple-900/50">
<div class="flex items-center gap-3"><div class="w-9 h-9 rounded-xl bg-purple-500 flex items-center justify-center"><PenLine class="w-4 h-4 text-white" /></div><div><h2 class="text-lg font-bold text-slate-900 dark:text-white">Create / Edit</h2><p class="text-xs text-slate-500 dark:text-slate-400">Author, configure, and manage your questions</p></div></div>
</div>
<div class="p-8 space-y-5">
<div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"><Type class="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" /><div><h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">Title (Required)</h4><p class="text-xs text-slate-500 dark:text-slate-400 mt-1">A clear, short name for your question. This is what appears in the Discover list. Example: "Total revenue by category this month" or "Top 10 astrologers by rating".</p></div></div>
<div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"><FileText class="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" /><div><h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">Question Body</h4><p class="text-xs text-slate-500 dark:text-slate-400 mt-1">The full natural language description sent to the AI. Be specific: mention columns you want (total_cost, rating), aggregations (SUM, COUNT, AVG), filters (category = Love), and grouping (GROUP BY city). The more detail, the better the AI result.</p></div></div>
<div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"><Tag class="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" /><div><h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">Category (Required)</h4><p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Organize into topics: <strong>Revenue &amp; Billing</strong> (money, costs, earnings), <strong>Consultation Metrics</strong> (counts, durations), <strong>Demographics</strong> (gender, location, age), <strong>Astrologer Performance</strong> (ratings, activity), <strong>User Engagement</strong> (behavior, retention), <strong>General</strong> (everything else).</p></div></div>
<div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"><Calendar class="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" /><div><h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">Requires Period Toggle</h4><p class="text-xs text-slate-500 dark:text-slate-400 mt-1"><strong>ON:</strong> User must pick a date range before running (Today, This Week, This Month, Custom). Use for time-dependent questions like "revenue this week" or "consultations yesterday". <strong>OFF:</strong> Runs immediately without date picker. Use for timeless questions like "top astrologers" or "total users by city".</p></div></div>
<div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"><Globe class="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" /><div><h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">Share with Team Toggle</h4><p class="text-xs text-slate-500 dark:text-slate-400 mt-1"><strong>ON:</strong> Question visible to ALL users in their Discover "Shared with me" section. They can run it independently (own execution, own snapshots). Only you (owner) can edit or archive. <strong>OFF:</strong> Private &#8212; only you can see and run it.</p></div></div>
<div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"><Hash class="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" /><div><h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">Question Ref &amp; Version</h4><p class="text-xs text-slate-500 dark:text-slate-400 mt-1"><strong>Ref:</strong> Auto-assigned on creation (Q-202605-00001). Never changes. Use to find your question. <strong>Version:</strong> Starts at 1, increments on every edit. Tracks change history. <strong>Status:</strong> saved &#8594; executed &#8594; result_saved &#8594; archived.</p></div></div>
<div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"><Archive class="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" /><div><h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">Actions: Save / Save &amp; Run / Archive</h4><p class="text-xs text-slate-500 dark:text-slate-400 mt-1"><strong>Save:</strong> Stores question without running (valid state). <strong>Save &amp; Run:</strong> Saves then immediately executes. <strong>Archive:</strong> Soft-delete &#8212; question becomes read-only, hidden from everyone, sharing forced OFF. Existing snapshots remain accessible.</p></div></div>
<div class="p-5 rounded-2xl bg-purple-50 dark:bg-purple-900/10 border border-purple-200 dark:border-purple-800/50">
<h4 class="text-xs font-bold text-purple-800 dark:text-purple-200 uppercase tracking-wider mb-3 flex items-center gap-2"><Lightbulb class="w-4 h-4" /> Example</h4>
<p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">Create a question: Title = "Monthly consultation count by city". Body = "Count distinct consultations grouped by current_city for the selected month. Show top 20 cities." Category = Demographics. Period Required = ON. Share = ON. Save. Now everyone on your team can run this for any month they want.</p>
</div>
</div>
</div>

<!-- SEARCH RESULTS SECTION -->
<div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
<div class="px-8 py-6 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 border-b border-amber-100 dark:border-amber-900/50">
<div class="flex items-center gap-3"><div class="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center"><BarChart3 class="w-4 h-4 text-white" /></div><div><h2 class="text-lg font-bold text-slate-900 dark:text-white">Search Results</h2><p class="text-xs text-slate-500 dark:text-slate-400">Find and manage your saved result snapshots</p></div></div>
</div>
<div class="p-8 space-y-5">
<div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"><Filter class="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" /><div><h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">Filters</h4><p class="text-xs text-slate-500 dark:text-slate-400 mt-1"><strong>Question ID:</strong> Find snapshots from a specific question. <strong>Category:</strong> Filter by topic. <strong>Period From/To:</strong> Find results for a specific date range. <strong>Keyword:</strong> Search in titles and labels.</p></div></div>
<div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"><Database class="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" /><div><h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">What are Snapshots?</h4><p class="text-xs text-slate-500 dark:text-slate-400 mt-1">A snapshot is a <strong>frozen copy</strong> of one execution result. When you click "Save Snapshot" after running a question, the answer is permanently stored here. One question can have many snapshots (different periods, different runs). They never change &#8212; even if you edit the question later.</p></div></div>
<div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"><Eye class="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" /><div><h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">View / Export / Delete</h4><p class="text-xs text-slate-500 dark:text-slate-400 mt-1"><strong>View:</strong> Opens a modal with the full result rendered as formatted text/tables. <strong>Export:</strong> Choose CSV (spreadsheet) or TXT (text document) &#8212; downloads the file. <strong>Delete:</strong> Only for your own snapshots. Permanently removes (question and execution remain).</p></div></div>
<div class="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"><Share2 class="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" /><div><h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">Shared Snapshots</h4><p class="text-xs text-slate-500 dark:text-slate-400 mt-1">If a question is shared (is_shared = ON), snapshots from that question are visible to everyone. You see a green "Shared" badge. You can view and export them but cannot delete (not your snapshot).</p></div></div>
<div class="p-5 rounded-2xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/50">
<h4 class="text-xs font-bold text-amber-800 dark:text-amber-200 uppercase tracking-wider mb-3 flex items-center gap-2"><Lightbulb class="w-4 h-4" /> Example</h4>
<p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">You saved 3 snapshots of "Weekly revenue" for Week 18, 19, and 20. Go to Search Results &#8594; filter Category = "Revenue" &#8594; see all 3 snapshots listed with their periods and dates. Click View on Week 20 to see the full breakdown. Click Export &#8594; CSV to download it for your spreadsheet.</p>
</div>
</div>
</div>

<!-- DATE FORMAT -->
<div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-8 shadow-sm">
<div class="flex items-center gap-3 mb-5"><div class="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center"><Clock class="w-4 h-4 text-slate-600 dark:text-slate-400" /></div><h2 class="text-lg font-bold text-slate-900 dark:text-white">Date &amp; Time Format</h2></div>
<p class="text-sm text-slate-600 dark:text-slate-300 mb-4">All dates throughout PragyaIQ are displayed in <strong>Indian Standard Time (IST, UTC+5:30)</strong>:</p>
<div class="flex flex-wrap gap-4 mb-4">
<div class="px-5 py-3 rounded-2xl bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800"><p class="text-[10px] text-brand-600 dark:text-brand-400 font-bold uppercase mb-1">Full Date + Time</p><code class="text-sm font-mono font-bold text-brand-700 dark:text-brand-300">20/05/2026 02:30 PM</code></div>
<div class="px-5 py-3 rounded-2xl bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-800"><p class="text-[10px] text-violet-600 dark:text-violet-400 font-bold uppercase mb-1">Date Only</p><code class="text-sm font-mono font-bold text-violet-700 dark:text-violet-300">20/05/2026</code></div>
<div class="px-5 py-3 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800"><p class="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase mb-1">Time Only</p><code class="text-sm font-mono font-bold text-emerald-700 dark:text-emerald-300">02:30 PM</code></div>
</div>
<p class="text-xs text-slate-500 dark:text-slate-400">Format: dd/mm/yyyy hh:mm AM/PM. The backend stores all timestamps in IST timezone (+05:30). 12-hour clock with AM/PM.</p>
</div>

<!-- KEY CONCEPTS -->
<div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-8 shadow-sm">
<h2 class="text-lg font-bold text-slate-900 dark:text-white mb-6">Key Concepts</h2>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div class="p-5 rounded-2xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/50"><div class="flex items-center gap-3 mb-2"><HelpCircle class="w-5 h-5 text-blue-600 dark:text-blue-400" /><h4 class="text-sm font-bold text-slate-800 dark:text-slate-200">Question</h4></div><p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">A saved query template. Has title, body (natural language), category, and settings. Can be run unlimited times. Gets a permanent ref ID (Q-YYYYMM-NNNNN).</p></div>
<div class="p-5 rounded-2xl bg-green-50 dark:bg-green-900/10 border border-green-100 dark:border-green-800/50"><div class="flex items-center gap-3 mb-2"><Zap class="w-5 h-5 text-green-600 dark:text-green-400" /><h4 class="text-sm font-bold text-slate-800 dark:text-slate-200">Execution</h4></div><p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Created every time you click Run. Records: who ran it, when, what period, how long it took, cost, and the result. One question = many executions.</p></div>
<div class="p-5 rounded-2xl bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-800/50"><div class="flex items-center gap-3 mb-2"><Save class="w-5 h-5 text-purple-600 dark:text-purple-400" /><h4 class="text-sm font-bold text-slate-800 dark:text-slate-200">Snapshot</h4></div><p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">A frozen copy of one result you chose to keep. Created by clicking "Save Snapshot". Searchable, exportable, permanent. Multiple snapshots per question (different periods).</p></div>
<div class="p-5 rounded-2xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800/50"><div class="flex items-center gap-3 mb-2"><Globe class="w-5 h-5 text-amber-600 dark:text-amber-400" /><h4 class="text-sm font-bold text-slate-800 dark:text-slate-200">Sharing</h4></div><p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Toggle in Edit. Makes question visible to all users. They run independently (own executions, own snapshots). Your data is never affected by others running your shared question.</p></div>
<div class="p-5 rounded-2xl bg-violet-50 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-800/50"><div class="flex items-center gap-3 mb-2"><Calendar class="w-5 h-5 text-violet-600 dark:text-violet-400" /><h4 class="text-sm font-bold text-slate-800 dark:text-slate-200">Period Required</h4></div><p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">A question property set by the author. When ON: must pick dates before running. When OFF: runs immediately. Use ON for time-dependent data (revenue this week), OFF for timeless data (top astrologers).</p></div>
<div class="p-5 rounded-2xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-800/50"><div class="flex items-center gap-3 mb-2"><Archive class="w-5 h-5 text-red-600 dark:text-red-400" /><h4 class="text-sm font-bold text-slate-800 dark:text-slate-200">Archive</h4></div><p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Soft-delete for questions. Becomes read-only, hidden from Discover and Search. Sharing forced OFF. Existing snapshots saved by others remain accessible to them.</p></div>
</div>
</div>

<!-- TIPS -->
<div class="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 rounded-3xl border border-emerald-200 dark:border-emerald-800/50 p-8">
<h2 class="text-lg font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2"><Sparkles class="w-5 h-5 text-emerald-600" /> Pro Tips</h2>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div class="flex items-start gap-3"><CheckCircle class="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" /><p class="text-xs text-slate-700 dark:text-slate-300">Be specific in your question body. Mention exact column names for better AI results.</p></div>
<div class="flex items-start gap-3"><CheckCircle class="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" /><p class="text-xs text-slate-700 dark:text-slate-300">Save snapshots for important results. You can always re-run, but snapshots are your permanent record.</p></div>
<div class="flex items-start gap-3"><CheckCircle class="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" /><p class="text-xs text-slate-700 dark:text-slate-300">Use "Period Required" for any question involving dates. It forces users to be explicit about timeframes.</p></div>
<div class="flex items-start gap-3"><CheckCircle class="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" /><p class="text-xs text-slate-700 dark:text-slate-300">Share commonly-used questions with your team. Everyone benefits, and each person gets independent results.</p></div>
<div class="flex items-start gap-3"><CheckCircle class="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" /><p class="text-xs text-slate-700 dark:text-slate-300">Label your snapshots clearly (e.g. "Week 20 Revenue" not just "result"). Makes searching much easier later.</p></div>
<div class="flex items-start gap-3"><CheckCircle class="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" /><p class="text-xs text-slate-700 dark:text-slate-300">Use Search Results to compare snapshots across weeks/months. Export to CSV for spreadsheet analysis.</p></div>
</div>
</div>

</div>
</div>
</template>
<script setup>
import { Zap, Search, PenLine, BarChart3, Filter, Users, Play, Save, Lightbulb, Type, FileText, Tag, Calendar, Globe, Hash, Archive, Clock, HelpCircle, Eye, Share2, Database, Sparkles, CheckCircle } from 'lucide-vue-next'
definePageMeta({ layout: 'default' })
const pageTitle = useState('pageTitle')
const pageSubtitle = useState('pageSubtitle')
pageTitle.value = 'How to Use'
pageSubtitle.value = 'Complete guide to PragyaIQ'
</script>
