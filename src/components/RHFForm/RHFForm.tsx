// src/components/RHFForm/RHFForm.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch } from 'react-redux';
import { useState } from 'react';
import { formSchema } from '../../schemas/validationSchema';
import { addSubmission, type Submission } from '../../store/submissionsSlice';
import { validateImage, convertToBase64 } from '../../utils/imageUtils';
import { checkPasswordStrength } from '../../utils/passwordStrength';
import { z } from 'zod'
import './RHFForm.css';

interface RHFFormProps {
  onClose: () => void;
}

type FormData = z.infer<typeof formSchema>

export const RHFForm = ({ onClose }: RHFFormProps) => {
  const dispatch = useDispatch();
  const [imageBase64, setImageBase64] = useState<string>('');
  const [passwordStrength, setPasswordStrength] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      age: undefined,
      email: '',
      gender: 'male',
      terms: false,
      password: '',
      confirmPassword: '',
      country: '',
      image: '',
    },
  });

  const watchPassword = watch('password');

  const updatePasswordStrength = (password: string) => {
    const { score } = checkPasswordStrength(password);
    setPasswordStrength(score);
  };

  const onSubmit = async (data: FormData) => {

  if (!imageBase64) {
    return;
  }
  
  const submissionData: Omit<Submission, 'id' | 'createdAt'>  = {
    ...data,
    image: imageBase64,
  };
  
  dispatch(addSubmission(submissionData));
  
  reset();
  setImageBase64('');
  setPasswordStrength(0);
  
  onClose();
};

const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;
  
  const validationError = validateImage(file);
  if (validationError) {
    alert(validationError);
    return;
  }
  
  const base64 = await convertToBase64(file);
  setImageBase64(base64);
};

return (
  <form onSubmit={handleSubmit(onSubmit)} className="rhf-form">
    {/*  Имя */}
    <div className="form-group">
      <label htmlFor="name">Name *</label>
      <input
        id="name"
        type="text"
        {...register('name')}
        className={errors.name ? 'error-input' : ''}
      />
      {errors.name && <span className="error-message">{errors.name.message}</span>}
    </div>

    {/*  Возраст */}
    <div className="form-group">
      <label htmlFor="age">Age *</label>
      <input
        id="age"
        type="number"
        {...register('age', { valueAsNumber: true })}
        className={errors.age ? 'error-input' : ''}
      />
      {errors.age && <span className="error-message">{errors.age.message}</span>}
    </div>

    {/*  Email */}
    <div className="form-group">
      <label htmlFor="email">Email *</label>
      <input
        id="email"
        type="email"
        {...register('email')}
        className={errors.email ? 'error-input' : ''}
      />
      {errors.email && <span className="error-message">{errors.email.message}</span>}
    </div>

    {/*  Select */}
    <div className="form-group">
      <label htmlFor="gender">Gender *</label>
      <select
        id="gender"
        {...register('gender')}
        className={errors.gender ? 'error-input' : ''}
      >
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
      </select>
      {errors.gender && <span className="error-message">{errors.gender.message}</span>}
    </div>

    {/* Password */}
    <div className="form-group">
      <label htmlFor="password">Password *</label>
      <input
        id="password"
        type="password"
        {...register('password')}
        onChange={(e) => updatePasswordStrength(e.target.value)}
        className={errors.password ? 'error-input' : ''}
      />
      
      {/* сила пароля */}
      <div className="password-strength">
        <div 
          className={`strength-bar strength-${passwordStrength}`}
          style={{ width: `${(passwordStrength + 1) * 20}%` }}
        />
        <span className="strength-text">
          {['Very Weak', 'Weak', 'Medium', 'Strong', 'Very Strong'][passwordStrength]}
        </span>
      </div>
      
      {errors.password && <span className="error-message">{errors.password.message}</span>}
    </div>

    {/* Confirm парол */}
    <div className="form-group">
      <label htmlFor="confirmPassword">Confirm Password *</label>
      <input
        id="confirmPassword"
        type="password"
        {...register('confirmPassword')}
        className={errors.confirmPassword ? 'error-input' : ''}
      />
      {errors.confirmPassword && <span className="error-message">{errors.confirmPassword.message}</span>}
    </div>

    {/* Image Upload */}
    <div className="form-group">
      <label htmlFor="image">Profile Image * (JPEG/PNG, max 5MB)</label>
      <input
        id="image"
        type="file"
        accept="image/jpeg,image/png"
        onChange={handleImageChange}
        className={errors.image ? 'error-input' : ''}
      />
      {imageBase64 && (
        <div className="image-preview">
          <img src={imageBase64} alt="Preview" className="preview-thumb" />
        </div>
      )}
      {errors.image && <span className="error-message">{errors.image.message}</span>}
    </div>

    {/* Country Autocomplete */}
    <div className="form-group">
      <label htmlFor="country">Country *</label>
      <input
        id="country"
        type="text"
        list="countries-list"
        {...register('country')}
        className={errors.country ? 'error-input' : ''}
      />
      <datalist id="countries-list">
        <option value="USA">USA</option>
        <option value="United Kingdom">United Kingdom</option>
        <option value="Canada">Canada</option>
        <option value="Germany">Germany</option>
        <option value="France">France</option>
        <option value="Japan">Japan</option>
      </datalist>
      {errors.country && <span className="error-message">{errors.country.message}</span>}
    </div>

    {/* Terms and Conditions */}
    <div className="form-group checkbox">
      <label>
        <input
          type="checkbox"
          {...register('terms')}
          className={errors.terms ? 'error-input' : ''}
        />
        I accept the Terms and Conditions *
      </label>
      {errors.terms && <span className="error-message">{errors.terms.message}</span>}
    </div>

    {/* Buttons */}
    <div className="form-actions">
      <button type="button" onClick={onClose} className="cancel-button">
        Cancel
      </button>
      <button 
        type="submit" 
        disabled={isSubmitting}
        className="submit-button"
      >
        {isSubmitting ? 'Submitting...' : 'Submit'}
      </button>
    </div>
  </form>
);
}