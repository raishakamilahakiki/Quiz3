import directoryPage from "../support/pageObjects/directoryPage.js";
import dataLogin from "../fixtures/dataLogin.json";
import dataDirectory from "../fixtures/dataDirectory.json";

describe("directory - Directory Feature dengan POM", () => {
  const directory = directoryPage;

  beforeEach(() => {
    directory.visit();
    // Login setiap sebelum test case
    directory.typeUsername(dataLogin.validUsername);
    directory.typePassword(dataLogin.validPassword);
    directory.clickLogin();
    directory.goToDirectory();
    directory.interceptDirectory();
  });

  it("TC-001 - User try to search with valid name", () => {
    //sesuaikan nama didatabase terbaru
    directory.selectEmployeeName(dataDirectory.searchName, dataDirectory.validName);
    directory.clickSearch();
    directory.verifyintercept();
    directory.verifyResult(dataDirectory.validName);
  });

  it("TC-002 - User try to search with invalid name", () => {
    //sesuaikan nama didatabase terbaru
    directory.selectEmployeeName(dataDirectory.invalidName);
    directory.clickSearch();
    directory.verifyintercept();
    directory.verifyNoResult(dataDirectory.invalidName);
  });

  it("TC-003 - User try to search with valid job title", () => {
    //sesuaikan nama didatabase terbaru
    directory.selectJobTitle(dataDirectory.jobTitle);
    directory.clickSearch();
    directory.verifyintercept();
    directory.verifyResultByJob(dataDirectory.jobTitle);
  });

  it("TC-004 - User try to search with valid location", () => {
    //sesuaikan nama didatabase terbaru
    directory.selectLocation(dataDirectory.location);
    directory.clickSearch();
    directory.verifyintercept();
    directory.verifyResultByLocation(dataDirectory.location);
  });

  it("TC-005 - User try to reset the filter", () => {
    //sesuaikan nama didatabase terbaru
    directory.selectEmployeeName(dataDirectory.searchName, dataDirectory.validName);
    directory.clickSearch();
    directory.clickReset();
    directory.verifyReset();
  });

  it("TC-006 - User try to search with empty field", () => {
    directory.clickSearch();
    directory.verifyintercept();
    directory.verifyAllResultsDisplayed();
  });
});