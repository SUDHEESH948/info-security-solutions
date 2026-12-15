const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict"),
  fs = require("fs");
(async () => {
  fs.mkdirSync("test-results", { recursive: true });
  const b = await chromium.launch({
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
  });
  try {
    const p = await b.newPage({ reducedMotion: "reduce" });
    p.setDefaultTimeout(8000);
    p.on("pageerror", (e) => console.log("ERROR", e.message.slice(0, 240)));
    await p.context().route("**/*", (r) => {
      const u = new URL(r.request().url());
      if (u.hostname !== "local.test") return r.abort();
      const file =
        "out" +
        (u.pathname === "/" ? "/index.html" : decodeURIComponent(u.pathname));
      if (fs.existsSync(file)) return r.fulfill({ path: file });
      console.log("missing", file);
      return r.abort();
    });
    await p.goto("http://local.test/");
    await p.waitForTimeout(900);
    for (const width of [360, 390, 480, 768, 1024, 1280, 1440, 1920]) {
      await p.setViewportSize({ width, height: width < 700 ? 844 : 900 });
      await p.waitForTimeout(120);
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      console.log(
        width,
        await p.evaluate(() => [
          document.documentElement.scrollWidth,
          ...Array.from(
            document.querySelectorAll("section,header,footer,form,.catalog"),
          )
            .filter((el) => el.scrollWidth > el.clientWidth + 1)
            .map((el) => el.className),
        ]),
      );
      if ([390, 1440].includes(width))
        await p.screenshot({ path: "test-results/test" + width + ".jpg" });
      if (width === 360) {
        await p.click(".toggle");
        await p.click('nav a[href="#products"]');
        assert.equal(await p.locator(".open").count(), 0);
      }
      await p.evaluate(() => scrollTo(0, 0));
    }
    await p.setViewportSize({ width: 1280, height: 850 });
    await p.click("#services .row:nth-child(8) button");
    await p.waitForSelector(".sceneFrame input:visible");
    await p.fill("[type=search]", "dome");
    assert.equal(await p.locator(".catalog button").count(), 1);
    await p.click(".catalog button");
    await p.click("text=In use");
    await p.keyboard.press("Escape");
    await p.fill("[type=search]", "");
    await p.click("#products .filters button:last-child");
    assert.equal(await p.locator(".catalog button").count(), 3);
    await p.focus(".compare input");
    await p.keyboard.press("ArrowRight");
    assert.equal(await p.inputValue(".compare input"), "51");
    await p.click(".industries .arrows button:last-child");
    await p.waitForSelector("text=Corporate Offices");
    await p.click(".rail button");
    await p.click(".close");
    await p.click(".faq button");
    await p.waitForSelector(".faq [aria-expanded=true]");
    await p.click("form button");
    assert(!(await p.locator("form").evaluate((el) => el.checkValidity())));
    for (const [name, v] of [
      ["Full Name", "Example Person"],
      ["Phone Number", "+91 98765 43210"],
      ["Location", "A & B"],
      ["Message", "Please quote"],
    ])
      await p.fill('[name="' + name + '"]', v);
    for (const el of await p.locator("select").all())
      await el.selectOption({ index: 1 });
    console.log(
      "invalid fields",
      await p
        .locator("form :invalid")
        .evaluateAll((els) => els.map((el) => el.name)),
    );
    await p.click("form button");
    const url = await p.getAttribute("form a", "href");
    assert(url.startsWith("https://wa.me/919947291342?text="));
    assert(decodeURIComponent(url).includes("A & B"));
    console.log("interaction checks passed");
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await p.goto("http://local.test/");
    await p.waitForTimeout(2500);
    for (const section of [
      "#about",
      "#services",
      "#products",
      ".compare",
      ".industries",
      ".process article:last-child",
      "#projects",
      ".glass",
      "#contact",
    ]) {
      await p
        .locator(section)
        .evaluate((e) => e.scrollIntoView({ behavior: "instant" }));
      await p.waitForTimeout(1650);
      if (section === ".process article:last-child")
        await p.waitForSelector('.stage img[alt="Testing & Support"]');
      if (section === "#products")
        console.log(
          "catalog mask",
          await p
            .locator(".catalog")
            .evaluate((e) => getComputedStyle(e).clipPath),
        );
      if (section === "#services")
        console.log(
          "services mask",
          await p
            .locator(".serviceLayout")
            .evaluate((e) => getComputedStyle(e).clipPath),
        );
      await p.screenshot({
        path: "test-results/screen" + section.replace(/[^a-z]/g, "") + ".jpg",
      });
      console.log(
        section,
        await p
          .locator(section)
          .evaluate((e) => [
            Math.round(e.getBoundingClientRect().top),
            getComputedStyle(e).opacity,
          ]),
      );
    }
  } finally {
    await b.close();
  }
})();
