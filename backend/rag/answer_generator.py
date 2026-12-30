
import re


def generate_answer(results, question):
    if not results:
        return {
            "answer": "Not found in the available documents.",
            "citations": []
        }

    q = question.lower()

    rules = [
        (
            ["dealer verification", "machines stock", "stock allocated to dealers"],
            r"Last date of verification of Machines Stock allocated to dealers by District level Committee[^\n]*?(\d{2}\.\d{2}\.\d{4})",
            "The last date for dealer stock verification is {}."
        ),
        (
            ["farmer", "applications", "application deadline"],
            r"Last date of submitting online applications by farmers on department portal[^\n]*?(\d{2}\.\d{2}\.\d{4})",
            "The last date for farmers to submit applications is {}."
        ),
        (
            ["beneficiary selection", "draw of lots"],
            r"Last date of Selection of beneficiaries through Draw of lots[^\n]*?(\d{2}\.\d{2}\.\d{4})",
            "The last date for beneficiary selection is {}."
        ),
        (
            ["purchase permission", "approval by ddas"],
            r"Last date of Approval by DDAs[^\n]*?(\d{2}\.\d{2}\.\d{4})",
            "The last date for purchase permission approval is {}."
        ),
        (
            ["subsidy verification"],
            r"Last date of Subsidy verification[^\n]*?(\d{2}\.\d{2}\.\d{4})",
            "The last date for subsidy verification is {}."
        ),
        (
            ["scheme year", "which year", "what year", "वर्ष", "साल"],
            r"(?:Scheme year:\s*|during the year\s*)(20\d{2}-\d{2})",
            "The scheme year is {}."
        ),
    ]

    for keywords, pattern, answer_template in rules:
        if any(keyword in q for keyword in keywords):
            for result in results:
                match = re.search(pattern, result["text"], re.IGNORECASE)

                if match:
                    return {
                        "answer": answer_template.format(match.group(1)),
                        "citations": [{"page": result["page"]}]
                    }

    # Subsidy percentage
    if "subsidy" in q or "percentage" in q:
        for result in results:
            if re.search(r"50%\s*subsidy", result["text"], re.IGNORECASE):
                return {
                    "answer": "The subsidy percentage is 50%.",
                    "citations": [{"page": result["page"]}]
                }

    return {
        "answer": "Not found in the available documents.",
        "citations": []
    }
