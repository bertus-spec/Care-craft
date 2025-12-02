<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Donation extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'title',
        'description',
        'category',
        'target_amount',
        'current_amount',
        'image',
    ];

    /**
     * The attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'target_amount' => 'decimal:2',
            'current_amount' => 'decimal:2',
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
        ];
    }

    /**
     * Get the progress percentage of the donation
     *
     * @return float
     */
    public function getProgressPercentageAttribute()
    {
        if ($this->target_amount == 0) {
            return 0;
        }
        
        $percentage = ($this->current_amount / $this->target_amount) * 100;
        return min($percentage, 100); // Cap at 100%
    }

    /**
     * Get formatted target amount
     *
     * @return string
     */
    public function getFormattedTargetAmountAttribute()
    {
        return 'Rp ' . number_format($this->target_amount, 0, ',', '.');
    }

    /**
     * Get formatted current amount
     *
     * @return string
     */
    public function getFormattedCurrentAmountAttribute()
    {
        return 'Rp ' . number_format($this->current_amount, 0, ',', '.');
    }

    /**
     * Scope a query to only include donations of a given category.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  string  $category
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeCategory($query, $category)
    {
        return $query->where('category', $category);
    }

    /**
     * Scope a query to only include active donations (not fully funded).
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeActive($query)
    {
        return $query->whereColumn('current_amount', '<', 'target_amount');
    }

    /**
     * Add donation amount to current amount
     *
     * @param float $amount
     * @return bool
     */
    public function addDonation($amount)
    {
        $this->current_amount += $amount;
        return $this->save();
    }
}
