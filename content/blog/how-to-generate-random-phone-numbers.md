---
title: "How to Generate a Fake Phone Number: Tool, Sheet or Code"
slug: "how-to-generate-random-phone-numbers"
excerpt: "How to generate a fake phone number that never rings a real person: by hand, with a free tool, in a spreadsheet or in code."
metaDescription: "How to generate a fake phone number for tests, demos and stories. Build one by hand in 3 steps, or use a free tool, Excel or Python. Safe blocks for 6 countries."
primaryKeyword: "how to generate a fake phone number"
date: "2025-02-23T06:23:00.000Z"
lastModified: "2026-12-27T00:00:00.000Z"
author: "Ugo Charles"
tags: ["generating"]
featuredImage: "/blog/how-to-generate-random-phone-numbers.webp"
---

![How to generate a fake phone number](/blog/how-to-generate-random-phone-numbers.webp)

To generate a fake phone number, take a real area code, add 555-01 and finish with any two digits, like (212) 555-0147. The free [random phone number generator](/tools/random-phone-number-generator) makes up to 50 of them in one click.

This guide covers the other ways too: a spreadsheet, a few lines of code, and the safe number blocks for six countries. The numbers are for testing apps, filling demo forms, mock data and fiction. They are not for calling anyone.

---

### **Make a Fake Phone Number by Hand**

For mock data, a screenshot or a story, you don't need an app:

1. Pick a real area code, like 212 for New York.
2. Add 555.
3. Add 01 and two more digits.

Result: (212) 555-0147. A US number has the same shape for a cell and a landline, so this works as a fake cell phone number too.

#### Safe fake numbers by country

Phone regulators keep these blocks for film, TV and fiction, so nobody owns the numbers in them.

| Country | Type or area | Safe block |
|---|---|---|
| US and Canada | Any normal area code | 555-0100 to 555-0199 |
| UK | Mobile | 07700 900000 to 900999 |
| UK | London | 020 7946 0000 to 0999 |
| UK | Manchester | 0161 496 0000 to 0999 |
| UK | Leeds | 0113 496 0000 to 0999 |
| UK | Cardiff | 029 2018 0000 to 0999 |
| Australia | Landline | 02, 03, 07 or 08, then 5550 and any 4 digits |
| France | Mobile | 06 39 98, then any 4 digits |
| France | Paris region | 01 99 00, then any 4 digits |
| Germany | Mobile | 0171 39200, then any 2 digits |
| Germany | Berlin | 030 23125, then any 3 digits |

Sources: [NANPA](https://nanpa.com/numbering/555-line-numbers) for the US and Canada, [Arcep](https://www.arcep.fr/uploads/tx_gsavis/25-2215.pdf) for France, the [Bundesnetzagentur](https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/DramaNumbers/artikel.html) for Germany, and [Wikipedia's list](https://en.wikipedia.org/wiki/Fictitious_telephone_number) of the Ofcom (UK) and ACMA (Australia) blocks.

---

### **Why Would You Need a Random Phone Number?**

Before we dive into how to generate random phone numbers, let’s talk about why you might need one. Here are some common reasons:

- **Testing applications and websites** – Developers often need phone numbers to test how their systems handle inputs from different countries.
- **Demos and screenshots** – A made-up number in the right format can't ring a real person.
- **Creating sample data** – Researchers and analysts sometimes need fake but realistic numbers for simulations.
- **Fiction and teaching** – Scripts, slides and classroom exercises need numbers that look real.

Now that we know why random numbers are useful, let’s explore how to generate them.

---

### **How Do Phone Numbers Work in Different Countries?**

Each country has a specific format for phone numbers, usually defined by an international dialing code and a local number structure. Here are a few examples:

- **United States (+1):** (555) 123-4567
- **United Kingdom (+44):** 07123 456789
- **India (+91):** 98765 43210
- **Germany (+49):** 0151 12345678

To generate a realistic random number, you need to ensure it follows the correct format for the country you’re targeting.

#### Phone number formats by country

| Country | Code | Digits after the code | Example format | Notes |
|---|---|---|---|---|
| United States, Canada | +1 | 10 | (212) 555-0147 | 555-0100 to 555-0199 are reserved for fiction |
| Mexico | +52 | 10 | 55 1234 5678 | All numbers moved to 10 digits in 2019 |
| Guatemala | +502 | 8 | 5123 4567 | No area codes |
| United Kingdom | +44 | 10 | 07700 900123 | 07700 900000 to 900999 are set aside for TV and film |
| Germany | +49 | 10 to 11 | 0151 23456789 | Mobiles start with 015, 016 or 017 |
| India | +91 | 10 | 98765 43210 | Mobiles start with 6, 7, 8 or 9 |

**Need one for a US state?** Use one of the state's area codes. For Colorado that is 303, 720 or 983 around Denver, 719 in the south and 970 in the north and west. Then add a 555-01XX ending so the number can't belong to anyone.

#### Mobile numbers

A "mobile phone number generator" just has to follow the mobile rules of the country. In the UK, mobiles start with 07. In India, mobiles start with 6, 7, 8 or 9. In Germany, they start with 015, 016 or 017. A generator that ignores these rules gives you numbers a form will reject.

---

### **Methods for Generating Random Phone Numbers**

| Method | Best for | Needs code? | Country control |
|---|---|---|---|
| [Random phone number generator](/tools/random-phone-number-generator) | Quick batches that are safe to show | No | US, Canada, UK, Australia, France and Germany |
| Spreadsheet formula | Filling a column of mock data | No | Only what you write in the formula |
| Python or JavaScript | Test suites and seeding databases | Yes | Full |

A spreadsheet or code works for any country. Change the country code, the area code and the digit count to match the format table above. Outside the safe blocks, a made-up number can match a real line, so keep those inside your test data.

There are a few ways to generate a random phone number, depending on your needs. Let’s explore them below:

### **1. Using Online Phone Number Generators**

Steps with a generator:

1. Pick the country, then a city or area code if you need one.
2. Say how many numbers you want.
3. Click generate and copy the list.
4. Check the format against the table above before you load it into your test data.

Several free tools on the internet allow you to generate random phone numbers instantly. These tools typically let you select a country and will generate a number that matches the format. Some popular options include:

- **[Randomyl's random phone number generator](/tools/random-phone-number-generator)** – Pick a country and a city, like UK mobile or Denver (303). Every number comes from the safe blocks above.
- **FakeNumber.org** – Generates realistic-looking numbers for multiple countries.
- **RandomPhoneNumber.com** – Creates phone numbers for various regions.
- **GeneratePlus.com** – Offers a wide range of fake data, including phone numbers.

Before you put a number from any other tool on screen, check it against the safe blocks above.

### **2. Using a Simple Formula or Code**

If you’re comfortable with basic coding, you can generate phone numbers yourself using programming languages like Python or JavaScript.

For example, here’s a simple Python snippet to generate a U.S. phone number:

```python
import random

def generate_us_number():
    area_code = random.choice([212, 305, 415, 617, 718])
    return f"({area_code}) 555-01{random.randint(0, 99):02d}"

print(generate_us_number())  # (415) 555-0173
```

The 555-0100 to 555-0199 block is reserved for fiction, so these numbers never belong to anyone. For a UK mobile, use the same idea with the 07700 900xxx block:

```python
def generate_uk_mobile():
    return f"07700 900{random.randint(0, 999):03d}"
```

### **3. Using Excel or Google Sheets**

If you don’t want to use code, you can generate random phone numbers in Excel or Google Sheets with a formula:

```latex
="+1 " & RANDBETWEEN(200, 999) & "-" & RANDBETWEEN(200, 999) & "-" & RANDBETWEEN(1000, 9999)
```

This will create a random U.S. phone number in the format +1 XXX-XXX-XXXX. It can land on a real line, so use it only when nobody will dial the result. For a safe version, keep the 555-01XX ending:

```latex
="+1 212-555-01" & TEXT(RANDBETWEEN(0, 99), "00")
```

To fill a column, paste the formula in the first cell and drag it down.

### **4. Mobile Apps for Temporary Numbers**

If you need a number to actually receive texts or calls, consider using a temporary phone number app. Some popular options include:

- **Google Voice** – Free U.S. numbers.
- **TextNow** – Free texting and calling.
- **Burner** – Disposable numbers for short-term use.

These apps give you real numbers. That is a different job from test data, so they are not covered by the methods above.

---

### **How to Test a Phone Field With Fake Numbers**

Phone fields break most often on formats nobody tried. Test at least two countries, and try each of these:

- A number in the right format for the country.
- The same number with spaces, dashes or brackets.
- A number that is too short, and one that is too long.
- A number with the country code, and one without.

#### Valid format is not the same as a real number

| Question | What it means | Does the right format prove it? |
|---|---|---|
| Is the format valid? | Right country code, length and first digits | Yes |
| Is it assigned to someone? | A carrier gave it to a customer | No |
| Can it get a text or call? | A phone or SIM is attached | No |

In the US and Canada, the area code and the next three digits can't start with 0 or 1. See [phone number formats](/blog/understanding-phone-number-formats) for more countries.

---

### **Things to Keep in Mind When Using Random Phone Numbers**

While generating random phone numbers can be useful, it’s important to be aware of some key considerations:

- **Avoid using real, active numbers** – Randomly generated numbers may belong to real people. Never use them to contact someone without permission.
- **Don’t use fake numbers for fraud** – Using a random number to mislead or scam people is illegal and unethical.
- **Be aware of number validation checks** – Some websites use verification methods that check if a number is real. Random numbers won’t work in such cases.
- **Respect terms of service** – Some platforms explicitly prohibit using fake numbers. Always check their policies before proceeding.

---

### **Fake Phone Number FAQ**

**Is it possible to generate a fake phone number?**

Yes. Any tool, formula or script that builds digits in the right pattern for a country will do it.

**Can I generate a fake phone number for free?**

Yes. The generator on this site is free and needs no sign-up. A spreadsheet formula costs nothing too.

**How do I generate a fake US phone number?**

Pick an area code, then add 555-01 and two more digits, like (415) 555-0173. The 555-0100 to 555-0199 block is set aside for fiction.

**What is a random phone number generator?**

A tool that builds phone numbers for you. It picks a country code, follows that country's rules for the first digits and the length, and fills in the rest at random.

**Can a fake phone number be traced?**

A number from the safe blocks has no owner and no SIM, so there is nobody to trace it to.

**What is the difference between a fake number and a burner number?**

A fake number is test data with no phone behind it. A burner number is a real, short-term line that takes calls and texts.

**Can a generated number get a text code?**

No. A made-up number has no phone behind it, so it can't receive a text or call. Don't use it to sign up for anything.

---

**Related guides:** [phone number formats](/blog/understanding-phone-number-formats) for digit counts by country · [is a random phone number generator legal](/blog/is-it-legal-to-use-a-random-phone-number-generator) for what is and isn't allowed

### **Final Thoughts: Use Random Phone Numbers Wisely**

Use a safe block and your test data, screenshot or story never bothers a stranger. By hand it takes three steps. For a list, use the [random phone number generator](/tools/random-phone-number-generator) and copy it straight into your sheet.
