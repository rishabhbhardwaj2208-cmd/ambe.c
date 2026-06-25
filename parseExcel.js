const xlsx = require('xlsx');
const fs = require('fs');

try {
  const workbook = xlsx.readFile('feedbacks.xlsx');
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const data = xlsx.utils.sheet_to_json(worksheet);
  fs.mkdirSync('public/data', { recursive: true });
  fs.writeFileSync('public/data/testimonials.json', JSON.stringify(data, null, 2));
  console.log('Successfully wrote to public/data/testimonials.json');
} catch (e) {
  console.error(e);
}
