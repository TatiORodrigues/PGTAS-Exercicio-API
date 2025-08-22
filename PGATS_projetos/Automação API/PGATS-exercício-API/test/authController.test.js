const chai = require('chai');
const sinon = require('sinon');
const supertest = require('supertest');
const app = require('../app');
const authService = require('../service/authService');
const expect = chai.expect;

describe('AuthController', () => {
  let loginStub;

  beforeEach(() => {
    loginStub = sinon.stub(authService, 'login');
  });

  afterEach(() => {
    loginStub.restore();
  });

  it('deve retornar sucesso no login válido', async () => {
    loginStub.returns({ success: true, user: { id: 1, username: 'admin' } });
    const res = await supertest(app)
      .post('/login')
      .send({ username: 'admin', password: 'admin123' });
    expect(res.status).to.equal(200);
    expect(res.body.success).to.be.true;
    expect(res.body.user.username).to.equal('admin');
  });

  it('deve retornar erro se usuário não for encontrado', async () => {
    loginStub.returns({ success: false, message: 'Usuário não encontrado.' });
    const res = await supertest(app)
      .post('/login')
      .send({ username: 'notfound', password: '123' });
    expect(res.status).to.equal(400);
    expect(res.body.success).to.be.false;
    expect(res.body.message).to.equal('Usuário não encontrado.');
  });

  it('deve retornar erro se senha estiver incorreta', async () => {
    loginStub.returns({ success: false, message: 'Senha incorreta.' });
    const res = await supertest(app)
      .post('/login')
      .send({ username: 'admin', password: 'wrong' });
    expect(res.status).to.equal(400);
    expect(res.body.success).to.be.false;
    expect(res.body.message).to.equal('Senha incorreta.');
  });

  it('deve retornar erro se usuário ou senha não forem enviados', async () => {
    loginStub.returns({ success: false, message: 'Usuário e senha obrigatórios.' });
    const res = await supertest(app)
      .post('/login')
      .send({ username: '', password: '' });
    expect(res.status).to.equal(400);
    expect(res.body.success).to.be.false;
    expect(res.body.message).to.equal('Usuário e senha obrigatórios.');
  });

  it('deve chamar o service com os parâmetros corretos', async () => {
    loginStub.returns({ success: false, message: 'Usuário não encontrado.' });
    await supertest(app)
      .post('/login')
      .send({ username: 'test', password: 'test123' });
    expect(loginStub.calledWith('test', 'test123')).to.be.true;
  });
});
