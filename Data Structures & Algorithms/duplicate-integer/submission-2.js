class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const num = new Set(nums)
        return nums.length !== num.size
    }
}
