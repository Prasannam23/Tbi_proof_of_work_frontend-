import { Button } from '@/components/ui/button';
import {
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function PasswordSecurity({
    passwordDetails,
    handlePasswordChange,
    handlePasswordSave
}) {
    return (
        <div>
            <CardHeader>
                <CardTitle className="text-2xl md:text-3xl text-[#1E3A8A] text-center">Password & Security</CardTitle>
                <CardDescription>
                    Change your password here.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form className="space-y-4">
                    <div className="flex flex-col space-y-1.5">
                        <Label htmlFor="currentPassword">Current Password</Label>
                        <Input
                            id="currentPassword"
                            name="currentPassword"
                            type="password"
                            value={passwordDetails.currentPassword}
                            onChange={handlePasswordChange}
                        />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex flex-col space-y-1.5 w-full sm:w-1/2">
                            <Label htmlFor="newPassword">New Password</Label>
                            <Input
                                id="newPassword"
                                name="newPassword"
                                type="password"
                                value={passwordDetails.newPassword}
                                onChange={handlePasswordChange}
                            />
                        </div>
                        <div className="flex flex-col space-y-1.5 w-full sm:w-1/2">
                            <Label htmlFor="confirmPassword">Confirm Password</Label>
                            <Input
                                id="confirmPassword"
                                name="confirmPassword"
                                type="password"
                                value={passwordDetails.confirmPassword}
                                onChange={handlePasswordChange}
                            />
                        </div>
                    </div>
                </form>
            </CardContent>
            <CardFooter className="border-t pt-6 mt-6">
                <Button onClick={handlePasswordSave}>Save Password</Button>
            </CardFooter>
        </div>
    );
}
