const { test, expect } = require("@playwright/test");

// Configuration
const CONFIG = {
  url: "https://www.swifttranslator.com/",
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 2000,
  },
  selectors: {
    inputField: "Input Your Singlish Text Here.",
    outputContainer:
      "div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap",
  },
};

// Test Data - Completely New Test Cases
const TEST_DATA = {
  positive: [
    {
      tcId: "Pos_Fun_001",
      name: "Simple greeting",
      input: "ආයුබෝවන්!",
      expected: "ආයුබෝවන්!",
    },
    {
      tcId: "Pos_Fun_002",
      name: "Simple statement",
      input: "mama gedhara yanavaa.",
      expected: "මම ගෙදර යනවා.",
    },
    {
      tcId: "Pos_Fun_003",
      name: "Question form",
      input: "oyaa enavadha?",
      expected: "ඔයා එනවද?",
    },
    {
      tcId: "Pos_Fun_004",
      name: "Imperative command",
      input: "vahaama enna.",
      expected: "වහාම එන්න.",
    },
    {
      tcId: "Pos_Fun_005",
      name: "Negative sentence",
      input: "mama ehema karanne naee.",
      expected: "මම එහෙම කරන්නේ නෑ.",
    },
    {
      tcId: "Pos_Fun_006",
      name: "Past tense",
      input: "mama iiyee gedhara giyaa.",
      expected: "මම ඊයේ ගෙදර ගියා.",
    },
    {
      tcId: "Pos_Fun_007",
      name: "Future tense",
      input: "mama heta enavaa.",
      expected: "මම හෙට එනවා.",
    },
    {
      tcId: "Pos_Fun_008",
      name: "Compound sentence",
      input: "api kaeema kanna yanavaa saha passee chithrapatayak balanavaa.",
      expected: "අපි කෑම කන්න යනවා සහ පස්සේ චිත්‍රපටයක් බලනවා.",
    },
    {
      tcId: "Pos_Fun_009",
      name: "Complex sentence",
      input: "oyaa enavaanam mama balan innavaa.",
      expected: "ඔයා එනවානම් මම බලන් ඉන්නවා.",
    },
    {
      tcId: "Pos_Fun_010",
      name: "Polite request",
      input:
        "karuNaakaralaa mata udhavvak karanna puLuvandha?",
      expected:
        "කරුණාකරලා මට උදව්වක් කරන්න පුළුවන්ද?",
    },
    {
      tcId: "Pos_Fun_011",
      name: "Informal phrasing",
      input: "ehema karapan.",
      expected: "එහෙම කරපන්.",
    },
    {
      tcId: "Pos_Fun_012",
      name: "Repeated words",
      input: "hari hari lassanayi.",
      expected: "හරි හරි ලස්සනයි.",
    },
    {
      tcId: "Pos_Fun_013",
      name: "Mixed English",
      input: "Zoom meeting ekak thiyennee.",
      expected: "Zoom meeting එකක් තියෙන්නේ.",
    },
    {
      tcId: "Pos_Fun_014",
      name: "Place name",
      input: "api Kandy valata yamu.",
      expected: "අපි Kandy වලට යමු.",
    },
    {
      tcId: "Pos_Fun_015",
      name: "Abbreviations",
      input: "magee ID eka dhenna.",
      expected: "මගේ ID එක දෙන්න.",
    },
    {
      tcId: "Pos_Fun_016",
      name: "Currency",
      input: "Rs. 1500 gevanna.",
      expected: "Rs. 1500 ගෙවන්න.",
    },
    {
      tcId: "Pos_Fun_017",
      name: "Time format",
      input: "7.30 AM enna.",
      expected: "7.30 AM එන්න.",
    },
    {
      tcId: "Pos_Fun_018",
      name: "Plural pronoun",
      input: "api yamu.",
      expected: "අපි යමු.",
    },
    {
      tcId: "Pos_Fun_019",
      name: "Formatting spaces",
      input: "mama gedhara yanavaa.",
      expected: "මම ගෙදර යනවා.",
    },
    {
      tcId: "Pos_Fun_020",
      name: "Line break input",
      input: "mama gedhara yanavaa.\napi passee kathaa karamu.",
      expected: "මම ගෙදර යනවා.\nඅපි පස්සේ කතා කරමු.",
    },
    {
      tcId: "Pos_Fun_021",
      name: "Long paragraph",
      input: "mama gedhara innavaa saha api heta gaman yamu kiyalaa hithan innavaa.",
      expected: "මම ගෙදර ඉන්නවා සහ අපි හෙට ගමන් යමු කියලා හිතන් ඉන්නවා.",
    },
    {
      tcId: "Pos_Fun_022",
      name: "Slang phrase",
      input: "ela machan!",
      expected: "එල මචන්!",
    },
    {
      tcId: "Pos_Fun_023",
      name: "Convert sentence containing numeric height unit and comparison",
      input: "mata eeka epaa.",
      expected: "මට ඒක එපා.",
    },
    {
      tcId: "Pos_Fun_024",
      name: "Question polite",
      input:
        "puLuvandha mata eeka dhenna?",
      expected:
        "පුළුවන්ද මට ඒක දෙන්න?",
    },
  ],

  negative: [
    {
      tcId: "Neg_Fun_001",
      name: "Joined words spacing",
      input: "mamagedharayanavaa",
      expected: "මම ගෙදර යනවා.",
    },
    {
      tcId: "Neg_Fun_002",
      name: "Convert short mixed-language sentence with partial English conversion issue",
      input: "ohu magen aehuvaa what is this machan kiyala",
      expected: "ඔහු මගෙන් ඇහුවා what is this මචන් කියල",
    },
    {
      tcId: "Neg_Fun_003",
      name: "Convert joined-word Singlish input with missing spaces",
      input: "adhamonavadhaudheetakannathiyennee",
      expected: "අද මොනවද උදේට කන්න තියෙන්නේ",
    },
    {
      tcId: "Neg_Fun_004",
      name: "Convert mixed-language question with incorrect English phrase transliteration",
      input: "eya mata kivva this is boring kiyala",
      expected: "එය මට කිව්ව this boring කියල",
    },
    {
      tcId: "Neg_Fun_005",
      name: "Convert sentence with English movie title and quotation marks",
      input: "api \"Man Of The Steel\" balanna yamudha?",
      expected: "අපි \"Man Of The Steel\" බලන්න යමුද?",
    },
    {
      tcId: "Neg_Fun_006",
      name: "Joined words spacing",
      input: "matakannamonaaharidhenna",
      expected: "මට කන්න මොනාහරි දෙන්න",
    },
    {
      tcId: "Neg_Fun_007",
      name: "Convert mixed-language command with incorrect English word transliteration",
      input: "eyaa mata kivuvaa He is a good man.",
      expected: "එයා මට කිවුවා He is a good man.",
    },
    {
      tcId: "Neg_Fun_008",
      name: "Converted Onput leaves part unconverted",
      input: "mama eyaava adhuranavaa. His name is Shaan.",
      expected: "මම එයාව අදුරනවා. His name is ෂාන්.",
    },
    {
      tcId: "Neg_Fun_009",
      name: "English word 'tyres' converts into incorrect Sinhala form",
      input: "hari hari, I will do it.",
      expected: "හරි හරි, I will do it.",
    },
    {
      tcId: "Neg_Fun_010",
      name: "Incorrect number-word mixture",
      input: "Wooww!! oyaa hari lassanayi.",
      expected: "Woww!! ඔයා හරි ලස්සනයි",
    },

  ],

  ui: {
    tcId: "Pos_UI_001",
    name: "Input field accepts valid Singlish text",
    input: "mama allapu gedharata yanavaa.",
    partialInput: "mama allapu",
    expectedFull: "මම අල්ලපු ගෙදරට යනවා.",
  },
};

// Helper Functions
class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState("networkidle");
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }

  async getInputField() {
    return this.page.getByRole("textbox", {
      name: CONFIG.selectors.inputField,
    });
  }

  async getOutputField() {
    return this.page
      .locator(CONFIG.selectors.outputContainer)
      .filter({ hasNot: this.page.locator("textarea") })
      .first();
  }

  async clearAndWait() {
    const input = await this.getInputField();
    await input.clear();
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }

  async typeInput(text) {
    const input = await this.getInputField();
    await input.fill(text);
  }

  async waitForOutput() {
    await this.page.waitForFunction(
      () => {
        const elements = Array.from(
          document.querySelectorAll(
            ".w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap",
          ),
        );
        const output = elements.find((el) => {
          const isInputField =
            el.tagName === "TEXTAREA" || el.getAttribute("role") === "textbox";
          return (
            !isInputField && el.textContent && el.textContent.trim().length > 0
          );
        });
        return output !== undefined;
      },
      { timeout: 10000 },
    );
    await this.page.waitForTimeout(CONFIG.timeouts.translation);
  }

  async getOutputText() {
    const output = await this.getOutputField();
    const text = await output.textContent();
    return text.trim();
  }

  async performTranslation(inputText) {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    return await this.getOutputText();
  }
}

// Test Suite
test.describe("SwiftTranslator - Singlish to Sinhala Conversion Tests", () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  // Positive Functional Tests
  test.describe("Positive Functional Tests", () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(
          testCase.input,
        );
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // Negative Functional Tests
  test.describe("Negative Functional Tests", () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(
          testCase.input,
        );
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  async function getSinhalaOutput(page) {
    return page.locator('[data-testid="sinhala-output"]'); // ← fix this selector
    // More robust version:
    // return page.locator('[data-testid="sinhala-output"], .output.sinhala, #result, .translation-result');
  }

test('Pos_UI_001: Real-time update behavior while typing - Negative phrasing', async ({ page }) => {
    const translator = new TranslatorPage(page);

    const inputField = await translator.getInputField();
    const outputLocator = await translator.getOutputField();

    await inputField.clear();
    await page.waitForTimeout(400);

    // Step 1: Type "ehema "
    await inputField.pressSequentially('ehema ');
    await page.waitForTimeout(700);
    await expect(outputLocator).toContainText(/එහෙම/i, { timeout: 8000 });

    // Step 2: Type "venna "
    await inputField.pressSequentially('venna ');
    await page.waitForTimeout(900);
    await expect(outputLocator).toContainText(/වෙන්න/i, { timeout: 8000 });

    // Step 3: Type "baee"
    await inputField.pressSequentially('baee');
    await page.waitForTimeout(1400);

    // Final expectation: "එහෙම වෙන්න බෑ"
    await expect(outputLocator).toContainText(
        /එහෙම.*වෙන්න.*බෑ/i,
        { timeout: 6000 }
    );
});

});