const assert = require('chai').assert;
const main = require('../server');

var expect = require("chai").expect;
var request = require("request");

describe("Divide Two Numbers", function() {
  var url = "http://localhost:8080/DivideTwoNumbers/17/10";
  it("returns status 200 to check if api works", function(done) {
      request(url, function(error, response, body) {
          expect(response.statusCode).to.equal(200);
          done()
        });
  });
  it("returns statusCode key in body to check if api give right result should be 200", function(done) {
      request(url, function(error, response, body) {
          body = JSON.parse(body)
          expect(body.statusCode).to.equal(200);
          done()
        });
  });
  it("returns the result as number", function(done) {
      request(url, function(error, response, body) {
          body = JSON.parse(body)
          expect(body.result).to.be.a('number');
          done()
        });
  });
  it("returns the result equal to 1.7", function(done) {
    request(url, function(error, response, body) {
        body = JSON.parse(body)
        expect(body.result).to.equal(1.7);
        done()
      });
});
it("returns the result not equal to 36", function(done) {
  request(url, function(error, response, body) {
      body = JSON.parse(body);
      expect(body.result).to.not.equal(36);
      done()
    });
});
});

describe("Add Two Numbers", function () {
    var url = "http://localhost:8080/addTwoNumbers/7/10";
    it("returns status 200 to check if api works", function (done) {
        request(url, function (error, response, body) {
            expect(response.statusCode).to.equal(200);
            done()
        });
    });
    it("returns statusCode key in body to check if api give right result should be 200", function (done) {
        request(url, function (error, response, body) {
            body = JSON.parse(body)
            expect(body.statusCode).to.equal(200);
            done()
        });
    });
    it("returns the result as number", function (done) {
        request(url, function (error, response, body) {
            body = JSON.parse(body)
            expect(body.result).to.be.a('number');
            done()
        });
    });
    it("returns the result equal to 17", function (done) {
        request(url, function (error, response, body) {
            body = JSON.parse(body)
            expect(body.result).to.equal(17);
            done()
        });
    });
    it("returns the result not equal to 15", function (done) {
        request(url, function (error, response, body) {
            body = JSON.parse(body);
            expect(body.result).to.not.equal(15);
            done()
        });
    });
});


describe("Subtract Two Numbers", function () {
    var url = "http://localhost:8080/subtractTwoNumbers/17/10";
    it("returns status 200 to check if api works", function (done) {
        request(url, function (error, response, body) {
            expect(response.statusCode).to.equal(200);
            done()
        });
    });
    it("returns statusCode key in body to check if api give right result should be 200", function (done) {
        request(url, function (error, response, body) {
            body = JSON.parse(body)
            expect(body.statusCode).to.equal(200);
            done()
        });
    });
    it("returns the result as number", function (done) {
        request(url, function (error, response, body) {
            body = JSON.parse(body)
            expect(body.result).to.be.a('number');
            done()
        });
    });
    it("returns the result equal to 7", function (done) {
        request(url, function (error, response, body) {
            body = JSON.parse(body)
            expect(body.result).to.equal(7);
            done()
        });
    });
    it("returns the result not equal to 15", function (done) {
        request(url, function (error, response, body) {
            body = JSON.parse(body);
            expect(body.result).to.not.equal(15);
            done()
        });
    });
});

describe("Multiply Two Numbers", function() {
  var url = "http://localhost:8080/MultiplyTwoNumbers/7/10";
  it("returns status 200 to check if api works", function(done) {
      request(url, function(error, response, body) {
          expect(response.statusCode).to.equal(200);
          done()
        });
  });
  it("returns statusCode key in body to check if api give right result should be 200", function(done) {
      request(url, function(error, response, body) {
          body = JSON.parse(body)
          expect(body.statusCode).to.equal(200);
          done()
        });
  });
  it("returns the result as number", function(done) {
      request(url, function(error, response, body) {
          body = JSON.parse(body)
          expect(body.result).to.be.a('number');
          done()
        });
  });
  it("returns the result equal to 70", function(done) {
    request(url, function(error, response, body) {
        body = JSON.parse(body)
        expect(body.result).to.equal(70);
        done()
      });
});
it("returns the result not equal to 53", function(done) {
  request(url, function(error, response, body) {
      body = JSON.parse(body);
      expect(body.result).to.not.equal(53);
      done()
    });
});
});

describe("Add Two strings", function () {
    var url = "http://localhost:8080/addTwoNumbers/a/b";
    it("should return status 200", function (done) {
        request(url, function (error, response, body) {
            expect(response.statusCode).to.equal(200);
            done()
        });
    });
    it("returns statusCode key in body to check if api gives right result should be 400", function (done) {
        request(url, function (error, response, body) {
            body = JSON.parse(body)
            expect(body.statusCode).to.equal(400);
            done()
        });
    });
    it("returns the result as null", function (done) {
        request(url, function (error, response, body) {
            body = JSON.parse(body)
            expect(body.result).to.be.a('null');
            done()
        });
    });
});