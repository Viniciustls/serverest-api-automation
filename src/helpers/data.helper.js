class DataHelper {
  generateRandomEmail() {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(7);

    return `test_${timestamp}_${random}@example.com`;
  }

  generateRandomId() {
    return Math.random().toString(36).substring(2, 15);
  }

  // A API retorna o header:
  // Location: /usuarios/{id}
  extractIdFromLocation(location) {
    if (!location) return null;

    const matches = location.match(/\/usuarios\/([a-zA-Z0-9]+)/);

    return matches ? matches[1] : null;
  }

  cleanEmail(email) {
    return email.toLowerCase().trim();
  }

  async wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  removeEmptyFields(obj) {
    return Object.fromEntries(
      Object.entries(obj).filter(
        ([_, value]) =>
          value !== undefined &&
          value !== null &&
          value !== ''
      )
    );
  }
}

module.exports = DataHelper;