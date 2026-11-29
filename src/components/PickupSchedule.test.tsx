import React from 'react';
import { render } from '@testing-library/react-native';
import { PickupSchedule } from '../components/PickupSchedule';

test('renders PickupSchedule component', () => {
  const onConfirm = jest.fn();
  const onBack = jest.fn();
  const { getByText } = render(
    <PickupSchedule wasteLabel="Plastic" bagCount={2} onBack={onBack} onConfirm={onConfirm} />,
  );
  expect(getByText('Choose a day and time')).toBeTruthy();
});
