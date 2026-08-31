// Port of lower_bound from https://en.cppreference.com/w/cpp/algorithm/lower_bound
// Used to compute insertion index to keep queue sorted after insertion
export default function lowerBound<T>(array: readonly T[], value: T, comparator: (a: T, b: T) => number): number {
	let first = 0;
	let count = array.length;

	// A priority queue appends far more often than it inserts: most arrivals sort
	// at or after everything already queued. Checking the tail first turns that
	// case from O(log n) comparisons into one, and costs one comparison otherwise.
	if (count > 0 && comparator(array[count - 1]!, value) <= 0) {
		return count;
	}

	while (count > 0) {
		const step = Math.trunc(count / 2);
		let it = first + step;

		if (comparator(array[it]!, value) <= 0) {
			first = ++it;
			count -= step + 1;
		} else {
			count = step;
		}
	}

	return first;
}
