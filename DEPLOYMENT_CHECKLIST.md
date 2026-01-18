# 🚀 Pre-Deployment Checklist

Complete this checklist before deploying to production to ensure the authentication system is secure.

## ✅ Security Configuration

- [ ] Generate a strong JWT secret using `./generate-jwt-secret.sh`
- [ ] Add `JWT_SECRET` to production environment variables
- [ ] Verify `JWT_SECRET` is NOT committed to version control
- [ ] Set `JWT_EXPIRES_IN` to appropriate value (default: 24h)
- [ ] Confirm `.env` file is in `.gitignore`

## ✅ Database Setup

- [ ] Test database creation runs successfully
- [ ] Verify users table is created with proper schema
- [ ] Confirm password hashing is working (register a test user)
- [ ] Test user login with correct credentials
- [ ] Test user login with incorrect credentials (should fail)
- [ ] Set up database backup strategy
- [ ] Ensure database file has proper permissions

## ✅ Backend Testing

- [ ] Test user registration endpoint
  ```bash
  curl -X POST http://localhost:5000/api/auth/register \
    -H "Content-Type: application/json" \
    -d '{"username":"testuser","email":"test@test.com","password":"test123"}'
  ```

- [ ] Test user login endpoint
  ```bash
  curl -X POST http://localhost:5000/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"username":"testuser","password":"test123"}'
  ```

- [ ] Test protected scrape endpoint without token (should return 401)
  ```bash
  curl -X POST http://localhost:5000/api/scrape \
    -H "Content-Type: application/json" \
    -d '{"url":"https://example.com"}'
  ```

- [ ] Test protected scrape endpoint with valid token (should work)
  ```bash
  curl -X POST http://localhost:5000/api/scrape \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer YOUR_TOKEN" \
    -d '{"url":"https://example.com"}'
  ```

- [ ] Test token expiration handling
- [ ] Verify error messages don't leak sensitive info

## ✅ Frontend Testing

- [ ] Navigate to app - should show login page
- [ ] Test registration form validation
- [ ] Test successful registration flow
- [ ] Test login form validation
- [ ] Test successful login flow
- [ ] Test logout functionality
- [ ] Verify session persists across page refresh
- [ ] Test scraping works when authenticated
- [ ] Test auto-logout on token expiration
- [ ] Check browser console for errors

## ✅ Production Environment

- [ ] HTTPS is enabled (REQUIRED - never use HTTP in production)
- [ ] CORS configured for production frontend URL
- [ ] Rate limiting enabled on auth endpoints
- [ ] Log aggregation set up
- [ ] Error monitoring configured
- [ ] Database backups automated
- [ ] Environment variables properly set
- [ ] SSL certificates valid and auto-renewing

## ✅ Documentation

- [ ] Team trained on authentication system
- [ ] User documentation created (if needed)
- [ ] API documentation updated
- [ ] Deployment runbook created
- [ ] Incident response plan documented

## ✅ Optional Enhancements (Recommended for Production)

- [ ] Email verification on registration
- [ ] Password reset functionality
- [ ] Rate limiting on login attempts (prevent brute force)
- [ ] CAPTCHA on registration/login
- [ ] httpOnly cookies instead of localStorage
- [ ] Token refresh mechanism
- [ ] Two-factor authentication (2FA)
- [ ] Account lockout after failed attempts
- [ ] Password strength requirements
- [ ] Activity logging for security audit

## 🔍 Quick Test Commands

### Test Full Flow
```bash
# 1. Register
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser1","email":"test1@test.com","password":"test1234"}' \
  | jq -r '.token')

# 2. Use token to scrape
curl -X POST http://localhost:5000/api/scrape \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"url":"https://example.com"}'
```

## 🚨 Security Warnings

❌ **DO NOT:**
- Commit JWT_SECRET to version control
- Use default JWT_SECRET in production
- Deploy without HTTPS
- Store sensitive data in localStorage without encryption
- Expose error details in production responses
- Skip input validation
- Use weak passwords

✅ **DO:**
- Generate strong random JWT_SECRET
- Use HTTPS in production
- Implement rate limiting
- Log security events
- Regularly update dependencies
- Monitor for suspicious activity
- Have incident response plan

## 📊 Success Criteria

Your authentication system is ready for production when:

1. ✅ All checklist items are completed
2. ✅ All tests pass successfully  
3. ✅ JWT_SECRET is strong and unique
4. ✅ HTTPS is enforced
5. ✅ No sensitive data in logs or errors
6. ✅ Database backups are working
7. ✅ Team is trained on the system
8. ✅ Monitoring and alerting configured

---

**Last Updated:** January 16, 2026  
**Status:** Use this checklist before every production deployment
