document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("[data-header]");
    const menu = document.querySelector("[data-menu]");
    const menuToggle = document.querySelector("[data-menu-toggle]");
    const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const setMenu = (open) => {
        if (!menu || !menuToggle) return;
        menu.classList.toggle("is-open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    };

    menuToggle?.addEventListener("click", () => {
        setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setMenu(false);
    });

    const updateHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 18);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    const syncAriaCurrent = (activeLink) => {
        navLinks.forEach((link) => {
            if (link === activeLink) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
        });
    };

    if (CSS.supports("scroll-target-group: auto")) {
        // Modern yol: görsel durumu CSS :target-current yönetir.
        // Erişilebilirlik için aria-current'ı eşitleriz; sayfa sonunda kısa son
        // bölüm gözlem bandına girmediği için görsel durumu elle düzeltiriz.
        const lastLink = navLinks[navLinks.length - 1];

        const syncFromTargetCurrent = () => {
            const atEnd =
                window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
            const current = document.querySelector(".nav-links a:target-current");

            navLinks.forEach((link) => link.classList.remove("is-active"));
            if (atEnd && lastLink) lastLink.classList.add("is-active");

            syncAriaCurrent(atEnd ? lastLink ?? current : current);
        };

        syncFromTargetCurrent();
        document.addEventListener("scrollend", syncFromTargetCurrent, { passive: true });
        window.addEventListener("hashchange", syncFromTargetCurrent);

        // scrollend bazı durumlarda geç kalır (programatik/instant scroll).
        // Debounce'lu scroll dinleyicisi ile modern yolda da senkron kalırız.
        let syncTimer;
        window.addEventListener(
            "scroll",
            () => {
                clearTimeout(syncTimer);
                syncTimer = setTimeout(syncFromTargetCurrent, 140);
            },
            { passive: true },
        );
    } else if ("IntersectionObserver" in window && sections.length) {
        // Fallback: scroll-target-group desteklemeyen tarayıcılar (Firefox, Safari).
        let activeId = null;

        const setActive = (id) => {
            if (id === activeId) return;
            activeId = id;
            navLinks.forEach((link) => {
                const isActive = link.getAttribute("href") === `#${id}`;
                link.classList.toggle("is-active", isActive);
            });
            syncAriaCurrent(navLinks.find((link) => link.classList.contains("is-active")));
        };

        const sectionObserver = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

                if (visible) setActive(visible.target.id);
            },
            { rootMargin: "-20% 0px -65%", threshold: [0, 0.25, 0.55] },
        );

        sections.forEach((section) => sectionObserver.observe(section));

        // Sayfa sonuna ulaşıldığında ince gözlem bandına hiçbir bölüm girmeyebilir
        // (özellikle kısa son bölümlerde). Bu durumda son bölümü aktif say.
        const syncAtPageEnd = () => {
            const atEnd =
                window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
            if (atEnd && sections.length) {
                setActive(sections[sections.length - 1].id);
            }
        };

        window.addEventListener("scroll", syncAtPageEnd, { passive: true });
        syncAtPageEnd();
    }

    const revealElements = document.querySelectorAll(".reveal");

    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
        revealElements.forEach((element) => element.classList.add("is-visible"));
    } else {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            { rootMargin: "0px 0px -8%", threshold: 0.12 },
        );

        revealElements.forEach((element) => revealObserver.observe(element));
    }

    const year = document.querySelector("[data-year]");
    if (year) year.textContent = String(new Date().getFullYear());
});
