
import re

def generate_answer(results, question):
    if not results:
        return {"answer": "Not found in the available documents.", "citations": []}

    q = question.lower()

    patterns = [
        (["subsidy", "percentage", "financial assistance"],
         r"50%\s*subsidy[^.\n]*"),
        (["last date", "deadline", "farmers", "application"],
         r"Last date of submitting online applications by farmers[^.\n]*"),
        (["scheme year", "which year", "what year", "वर्ष", "साल"],
         r"(?:Scheme year:\s*|during the year\s*)(20\d{2}-\d{2})")
    ]

    for keywords, pattern in patterns:
        if any(word in q for word in keywords):
            for result in results:
                match = re.search(pattern, result["text"], re.IGNORECASE)
                if match:
                    answer = match.group(0).strip()
                    if keywords[0] == "scheme year":
                        answer = f"The scheme year is {match.group(1)}."
                    return {
                        "answer": answer,
                        "citations": [{"page": result["page"]}]
                    }

    return {
        "answer": "Not found in the available documents.",
        "citations": []
    }
