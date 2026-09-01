with open('src/pages/Screening/Screening.jsx', 'r', encoding='utf-8') as f:
    lines = f.readlines()
for i in range(len(lines)):
    if "fetch('/api/predict'," in lines[i]:
        lines[i] = lines[i].replace("fetch('/api/predict',", "fetch((import.meta.env.VITE_API_URL || '') + '/api/predict',")
with open('src/pages/Screening/Screening.jsx', 'w', encoding='utf-8') as f:
    f.writelines(lines)
