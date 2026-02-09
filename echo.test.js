const chai = require('chai');
const chaiHttp = require('chai-http');
const server = require('../server');

// Configure Chai
const should = chai.should();
chai.use(chaiHttp);

describe('Echo Server API', () => {

  // Test 1: Plain Text Echo
  it('should echo plain text and preserve text/plain content type', (done) => {
    const textPayload = 'Hello Node World';

    chai.request(server)
      .post('/')
      .set('Content-Type', 'text/plain')
      .send(textPayload)
      .end((err, res) => {
        res.should.have.status(200);
        res.should.have.header('content-type', /^text\/plain/); // Regex allows for charset suffix
        res.text.should.equal(textPayload);
        done();
      });
  });

  // Test 2: JSON Echo (Preservation)
  it('should echo JSON body and preserve application/json content type', (done) => {
    const jsonPayload = { key: 'value', id: 123 };

    chai.request(server)
      .post('/')
      .set('Content-Type', 'application/json')
      .send(jsonPayload)
      .end((err, res) => {
        res.should.have.status(200);
        res.should.have.header('content-type', /^application\/json/);
        // Compare parsed body to ensure the JSON structure is intact
        res.body.should.deep.equal(jsonPayload);
        done();
      });
  });

  // Test 3: Default Content-Type and Empty Body
  it('should default to text/plain if no Content-Type is provided', (done) => {
    chai.request(server)
      .post('/')
      .unset('Content-Type') // Explicitly remove header to test default behavior
      .send('') // Empty body
      .end((err, res) => {
        res.should.have.status(200);
        res.should.have.header('content-type', /^text\/plain/);
        res.text.should.equal('');
        done();
      });
  });

});