interface StrengthResult {
    score: number;
    message: string;
}

export const checkPasswordStrength = (password: string): StrengthResult => {
    let score = 0;

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;

    if (/\d/.test(password)) score++;

    if (/[A-Z]/.test(password)) score++;

    if (/[a-z]/.test(password)) score++;

    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;

    const normalizedScore = Math.min(Math.floor(score / 2), 4);

    const messages = [
        'Very Weak',
        'Weak', 
        'Medium',
        'Strong',
        'Very Strong'
    ];

    return {
        score: normalizedScore,
        message: messages[normalizedScore]
    }
}