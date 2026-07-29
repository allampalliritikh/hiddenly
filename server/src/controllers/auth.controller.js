const authService = require("../services/auth.service");
const gamificationService = require("../services/gamification.service");
const { sendEmail } = require("../utils/email.util");

const registerUser = async (req, res) => {
  try {
    const result = await authService.register(
      req.body,
      req.file
    );

    const gamification = await gamificationService
      .awardXp(result.user.id, "REGISTER")
      .catch((err) => {
        console.error("XP award failed:", err.message);
        return null;
      });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      ...result,
      gamification,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const result = await authService.login(req.body);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      ...result,
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await authService.getMe(req.user.id);

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= FORGOT PASSWORD =================

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const { rawToken } =
      await authService.forgotPassword(email);

    // Always respond the same way whether or not the
    // email exists — prevents account enumeration.
    if (rawToken) {
      const clientUrl =
        process.env.CLIENT_URL ||
        "http://localhost:5173";

      const resetUrl = `${clientUrl}/reset-password/${rawToken}`;

      await sendEmail({
        to: email,
        subject: "Reset your Hiddenly password",
        html: `
          <p>You requested a password reset.</p>
          <p><a href="${resetUrl}">Click here to reset your password</a></p>
          <p>This link expires in 30 minutes. If you didn't request this, you can safely ignore this email.</p>
        `,
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "If an account with that email exists, a reset link has been sent.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= RESET PASSWORD =================

const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    const result = await authService.resetPassword(
      token,
      password
    );

    return res.status(200).json({
      success: true,
      message: "Password reset successfully",
      ...result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= VERIFY EMAIL =================

const verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;

    await authService.verifyEmail(token);

    return res.status(200).json({
      success: true,
      message: "Email verified successfully!",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= RESEND VERIFICATION =================

const resendVerification = async (req, res) => {
  try {
    const { rawToken, email } =
      await authService.resendVerification(
        req.user._id
      );

    const clientUrl =
      process.env.CLIENT_URL ||
      "http://localhost:5173";

    const verifyUrl = `${clientUrl}/verify-email/${rawToken}`;

    await sendEmail({
      to: email,
      subject: "Verify your Hiddenly email",
      html: `
        <p>Here's your new verification link:</p>
        <p><a href="${verifyUrl}">Click here to verify your email</a></p>
        <p>This link expires in 24 hours.</p>
      `,
    });

    return res.status(200).json({
      success: true,
      message: "Verification email sent.",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
  forgotPassword,
  resetPassword,
  verifyEmail,
  resendVerification,
};