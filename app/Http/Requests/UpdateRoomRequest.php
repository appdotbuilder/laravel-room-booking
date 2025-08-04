<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateRoomRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return auth()->user() && auth()->user()->isAdmin();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'location' => 'required|string|max:255',
            'facilities' => 'nullable|array',
            'facilities.*' => 'string|max:255',
            'capacity' => 'required|integer|min:1|max:1000',
            'is_active' => 'boolean',
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Room name is required.',
            'location.required' => 'Room location is required.',
            'capacity.required' => 'Room capacity is required.',
            'capacity.min' => 'Room capacity must be at least 1 person.',
            'capacity.max' => 'Room capacity cannot exceed 1000 people.',
        ];
    }
}