import fs from 'fs'
import path from 'path'
import { Review } from './types'

// In-memory storage for production (Vercel)
let memoryStorage: { [key: string]: { isSelected?: boolean; isPublic?: boolean; status?: 'approved' | 'pending' } } = {}

// File path for development storage
const STORAGE_FILE = path.join(process.cwd(), 'data', 'review-selections.json')

// Ensure data directory exists
function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), 'data')
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
}

// Load selections from file (development) or memory (production)
export function loadReviewSelections(): { [key: string]: { isSelected?: boolean; isPublic?: boolean; status?: 'approved' | 'pending' } } {
  try {
    // In development, try to read from file
    if (process.env.NODE_ENV === 'development') {
      ensureDataDirectory()
      if (fs.existsSync(STORAGE_FILE)) {
        const data = fs.readFileSync(STORAGE_FILE, 'utf8')
        return JSON.parse(data)
      }
    }
    
    // In production or if file doesn't exist, use memory storage
    return memoryStorage
  } catch (error) {
    console.error('Error loading review selections:', error)
    return {}
  }
}

// Save selections to file (development) or memory (production)
export function saveReviewSelections(selections: { [key: string]: { isSelected?: boolean; isPublic?: boolean; status?: 'approved' | 'pending' } }) {
  try {
    // Always update memory storage
    memoryStorage = { ...selections }
    
    // In development, also save to file
    if (process.env.NODE_ENV === 'development') {
      ensureDataDirectory()
      fs.writeFileSync(STORAGE_FILE, JSON.stringify(selections, null, 2))
    }
    
    return true
  } catch (error) {
    console.error('Error saving review selections:', error)
    return false
  }
}

// Update a single review's selection status
export function updateReviewSelection(reviewId: string, isSelected: boolean): boolean {
  try {
    const selections = loadReviewSelections()
    selections[reviewId] = {
      ...selections[reviewId],
      isSelected
    }
    return saveReviewSelections(selections)
  } catch (error) {
    console.error('Error updating review selection:', error)
    return false
  }
}

// Update a single review's public status
export function updateReviewPublicStatus(reviewId: string, isPublic: boolean): boolean {
  try {
    const selections = loadReviewSelections()
    selections[reviewId] = {
      ...selections[reviewId],
      isPublic
    }
    return saveReviewSelections(selections)
  } catch (error) {
    console.error('Error updating review public status:', error)
    return false
  }
}

// Update a single review's approval status
export function updateReviewApprovalStatus(reviewId: string, status: 'approved' | 'pending'): boolean {
  try {
    const selections = loadReviewSelections()
    selections[reviewId] = {
      ...selections[reviewId],
      status
    }
    return saveReviewSelections(selections)
  } catch (error) {
    console.error('Error updating review approval status:', error)
    return false
  }
}

// Apply stored selections to reviews array
export function applyStoredSelections(reviews: Review[]): Review[] {
  const selections = loadReviewSelections()

  return reviews.map(review => ({
    ...review,
    isSelected: selections[review.id]?.isSelected ?? review.isSelected ?? false,
    isPublic: selections[review.id]?.isPublic ?? review.isPublic ?? false,
    status: selections[review.id]?.status ?? review.status
  }))
}

// Bulk update multiple reviews
export function bulkUpdateSelections(updates: { reviewId: string; isSelected?: boolean; isPublic?: boolean; status?: 'approved' | 'pending' }[]): boolean {
  try {
    const selections = loadReviewSelections()
    
    updates.forEach(({ reviewId, isSelected, isPublic, status }) => {
      selections[reviewId] = {
        ...selections[reviewId],
        ...(isSelected !== undefined && { isSelected }),
        ...(isPublic !== undefined && { isPublic }),
        ...(status !== undefined && { status })
      }
    })
    
    return saveReviewSelections(selections)
  } catch (error) {
    console.error('Error bulk updating selections:', error)
    return false
  }
}
