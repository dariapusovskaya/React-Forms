import { useDispatch } from "react-redux";
import { useRef, useState } from "react";
import { validateImage, convertToBase64 } from "../../utils/imageUtils";
import { formSchema } from "../../schemas/validationSchema";
import { checkPasswordStrength } from '../../utils/passwordStrength';
import { addSubmission } from "../../store/submissionsSlice";


interface UncontrolledFormProps {
    onClose: () => void;
};

export const UncontrolledForm = ({ onClose }: UncontrolledFormProps) => {
    const dispatch = useDispatch();

    const [ errors, setErrors ] = useState<Record<string, string>>({});

    const nameRef = useRef<HTMLInputElement>(null);
    const ageRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const genderRef = useRef<HTMLSelectElement>(null);
    const termsRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const confirmPasswordRef = useRef<HTMLInputElement>(null);
    const countryRef = useRef<HTMLInputElement>(null);
    const imageRef = useRef<HTMLInputElement>(null);

    const [ passwordStrength, setPasswordStrength ] = useState(0);
    const [imageBase64, setImageBase64] = useState<string>('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const formData = {
            name: nameRef.current?.value || '',
            age: Number(ageRef.current?.value) || 0,
            email: emailRef.current?.value || '',
            gender: genderRef.current?.value as 'male' | 'female' | 'other',
            terms: termsRef.current?.checked || false,
            password: passwordRef.current?.value || '',
            confirmPassword: confirmPasswordRef.current?.value || '',
            country: countryRef.current?.value || '',
            image: imageBase64 || ''
        }

        const result = formSchema.safeParse(formData);

        if (!result.success) {
            const errorMap: Record<string, string> = {};
            result.error.issues.forEach((err) => {
                if (err.path[0]) {
                    errorMap[err.path[0].toString()] = err.message;
                }
            });
            setErrors(errorMap);
            return;
        }

        if (imageRef.current?.files?.[0]) {
            const file = imageRef.current.files[0];
            const validationError = validateImage(file);

            if (validationError) {
                setErrors({ image: validationError });
                return;
            }

            const base64 = await convertToBase64(file);
            formData.image = base64;
        }

        dispatch(addSubmission(formData));
        if (nameRef.current) nameRef.current.value = '';
        if (ageRef.current) ageRef.current.value = '';
        if (emailRef.current) emailRef.current.value = '';
        if (genderRef.current) genderRef.current.value = '';
        if (termsRef.current) termsRef.current.value = '';
        if (passwordRef.current) passwordRef.current.value = '';
        if (confirmPasswordRef.current) confirmPasswordRef.current.value = '';
        if (countryRef.current) countryRef.current.value = '';
        if (imageRef.current) imageRef.current.value = '';

        setErrors({});

        onClose();
    };

    const handlePasswordChange = () => {
        const password = passwordRef.current?.value || '';
        const { score } = checkPasswordStrength(password);
        setPasswordStrength(score);
    };

    return (
        <form onSubmit={handleSubmit} className="uncontrolled-form">
            {/* Поле Имя */}
            <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
                id="name"
                ref={nameRef}
                type="text"
                className={errors.name ? 'error-input' : ''}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
            </div>
            
            {/* Поле Возраст */}
            <div className="form-group">
            <label htmlFor="age">Age *</label>
            <input
                id="age"
                ref={ageRef}
                type="number"
                className={errors.age ? 'error-input' : ''}
            />
            {errors.age && <span className="error-message">{errors.age}</span>}
            </div>
            
            {/* Поле Email */}
            <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
                id="email"
                ref={emailRef}
                type="email"
                className={errors.email ? 'error-input' : ''}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
            </div>
            
            {/* Gender (radio/select) */}
            <div className="form-group">
            <label htmlFor="gender">Gender *</label>
            <select id="gender" ref={genderRef} className={errors.gender ? 'error-input' : ''}>
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
            </select>
            {errors.gender && <span className="error-message">{errors.gender}</span>}
            </div>
            
            {/* Password с индикатором силы */}
            <div className="form-group">
            <label htmlFor="password">Password *</label>
            <input
                id="password"
                ref={passwordRef}
                type="password"
                onChange={handlePasswordChange}
                className={errors.password ? 'error-input' : ''}
            />
            {/* Индикатор силы пароля */}
            <div className="password-strength">
                <div 
                className={`strength-bar strength-${passwordStrength}`}
                style={{ width: `${(passwordStrength + 1) * 20}%` }}
                />
                <span className="strength-text">
                {['Очень слабый', 'Слабый', 'Средний', 'Сильный', 'Очень сильный'][passwordStrength]}
                </span>
            </div>
            {errors.password && <span className="error-message">{errors.password}</span>}
            </div>
            
            {/* Confirm Password */}
            <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password *</label>
            <input
                id="confirmPassword"
                ref={confirmPasswordRef}
                type="password"
                className={errors.confirmPassword ? 'error-input' : ''}
            />
            {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>
            
            {/* Image Upload */}
            <div className="form-group">
            <label htmlFor="image">Profile Image * (JPEG/PNG, max 5MB)</label>
            <input
                id="image"
                ref={imageRef}
                type="file"
                accept="image/jpeg,image/png"
                className={errors.image ? 'error-input' : ''}
            />
            {errors.image && <span className="error-message">{errors.image}</span>}
            </div>
            
            {/* Country Autocomplete */}
            <div className="form-group">
            <label htmlFor="country">Country *</label>
            <input
                id="country"
                ref={countryRef}
                type="text"
                list="countries-list"
                className={errors.country ? 'error-input' : ''}
            />
            <datalist id="countries-list">
                <option value="USA">USA</option>
                <option value="UK">UK</option>
                <option value="Canada">Canada</option>
                {/* ... больше стран */}
            </datalist>
            {errors.country && <span className="error-message">{errors.country}</span>}
            </div>
            
            {/* Terms and Conditions */}
            <div className="form-group checkbox">
            <label>
                <input
                type="checkbox"
                ref={termsRef}
                className={errors.terms ? 'error-input' : ''}
                />
                I accept the Terms and Conditions *
            </label>
            {errors.terms && <span className="error-message">{errors.terms}</span>}
            </div>
            
            {/* Buttons */}
            <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-button">
                Cancel
            </button>
            <button type="submit" className="submit-button">
                Submit
            </button>
            </div>
        </form>
);
}