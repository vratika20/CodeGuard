import difflib


def read_file(filepath):
    try:
        with open(filepath, "r", encoding="utf-8") as file:
            return file.read()
    except Exception as e:
        print("Error reading file:", e)
        return ""


def calculate_similarity(file1_path, file2_path):
    code1 = read_file(file1_path)
    code2 = read_file(file2_path)

    if not code1 or not code2:
        return 0

    matcher = difflib.SequenceMatcher(None, code1, code2)

    similarity = matcher.ratio() * 100

    return round(similarity, 2)